function readBlobAsBuffer(blob) {
    return new Promise((resolve, reject) => {
        let reader = new FileReader();
        reader.onload = () => {
            resolve(reader.result);
        };
        reader.onerror = () => {
            reject(reader.error);
        };
        reader.readAsArrayBuffer(blob);
    });
}
/** Exception class for operations that exceeded their timeout duration. */
class TimeoutError extends Error {
    constructor(timeout) {
        super(`Timeout of ${timeout} ms exceeded`);
        this.name = "TimeoutError";
        this.timeout = timeout;
    }
}
function runWithTimeout(promise, timeout) {
    return new Promise((resolve, reject) => {
        // Set up timeout
        let timedOut = false;
        let tid = setTimeout(() => {
            // Set sentinel first to prevent race in promise resolving
            timedOut = true;
            reject(new TimeoutError(timeout));
        }, timeout);
        // Passthrough
        promise
            .then((val) => {
            if (!timedOut) {
                resolve(val);
            }
        })
            .catch((err) => {
            if (!timedOut) {
                reject(err);
            }
        })
            .finally(() => {
            if (!timedOut) {
                clearTimeout(tid);
            }
        });
    });
}
const FILE_MAGIC = 0xed26ff3a;
const MAJOR_VERSION = 1;
const MINOR_VERSION = 0;
const FILE_HEADER_SIZE = 28;
const CHUNK_HEADER_SIZE = 12;
// AOSP libsparse uses 64 MiB chunks
const RAW_CHUNK_SIZE = 64 * 1024 * 1024;
class ImageError extends Error {
    constructor(message) {
        super(message);
        this.name = "ImageError";
    }
}
var ChunkType;
(function (ChunkType) {
    ChunkType[ChunkType["Raw"] = 51905] = "Raw";
    ChunkType[ChunkType["Fill"] = 51906] = "Fill";
    ChunkType[ChunkType["Skip"] = 51907] = "Skip";
    ChunkType[ChunkType["Crc32"] = 51908] = "Crc32";
})(ChunkType || (ChunkType = {}));
/**
 * Returns a parsed version of the sparse image file header from the given buffer.
 *
 * @param {ArrayBuffer} buffer - Raw file header data.
 * @returns {SparseHeader} Object containing the header information.
 */
function parseFileHeader(buffer) {
    let view = new DataView(buffer);
    let magic = view.getUint32(0, true);
    if (magic !== FILE_MAGIC) {
        return null;
    }
    // v1.0+
    let major = view.getUint16(4, true);
    let minor = view.getUint16(6, true);
    if (major !== MAJOR_VERSION || minor < MINOR_VERSION) {
        throw new ImageError(`Unsupported sparse image version ${major}.${minor}`);
    }
    let fileHdrSize = view.getUint16(8, true);
    let chunkHdrSize = view.getUint16(10, true);
    if (fileHdrSize !== FILE_HEADER_SIZE ||
        chunkHdrSize !== CHUNK_HEADER_SIZE) {
        throw new ImageError(`Invalid file header size ${fileHdrSize}, chunk header size ${chunkHdrSize}`);
    }
    let blockSize = view.getUint32(12, true);
    if (blockSize % 4 !== 0) {
        throw new ImageError(`Block size ${blockSize} is not a multiple of 4`);
    }
    return {
        blockSize: blockSize,
        blocks: view.getUint32(16, true),
        chunks: view.getUint32(20, true),
        crc32: view.getUint32(24, true),
    };
}
function parseChunkHeader(buffer) {
    let view = new DataView(buffer);
    // This isn't the same as what createImage takes.
    // Further processing needs to be done on the chunks.
    return {
        type: view.getUint16(0, true),
        /* 2: reserved, 16 bits */
        blocks: view.getUint32(4, true),
        dataBytes: view.getUint32(8, true) - CHUNK_HEADER_SIZE,
        data: null,
    };
}
function calcChunksBlockSize(chunks) {
    return chunks
        .map((chunk) => chunk.blocks)
        .reduce((total, c) => total + c, 0);
}
function calcChunksDataSize(chunks) {
    return chunks
        .map((chunk) => chunk.data.size)
        .reduce((total, c) => total + c, 0);
}
function calcChunksSize(chunks) {
    // 28-byte file header, 12-byte chunk headers
    let overhead = FILE_HEADER_SIZE + CHUNK_HEADER_SIZE * chunks.length;
    return overhead + calcChunksDataSize(chunks);
}
async function createImage(header, chunks) {
    let parts = [];
    let buffer = new ArrayBuffer(FILE_HEADER_SIZE);
    let dataView = new DataView(buffer);
    dataView.setUint32(0, FILE_MAGIC, true);
    // v1.0
    dataView.setUint16(4, MAJOR_VERSION, true);
    dataView.setUint16(6, MINOR_VERSION, true);
    dataView.setUint16(8, FILE_HEADER_SIZE, true);
    dataView.setUint16(10, CHUNK_HEADER_SIZE, true);
    // Match input parameters
    dataView.setUint32(12, header.blockSize, true);
    dataView.setUint32(16, header.blocks, true);
    dataView.setUint32(20, chunks.length, true);
    // We don't care about the CRC. AOSP docs specify that this should be a CRC32,
    // but AOSP libsparse always sets 0 and puts the CRC in a final undocumented
    // 0xCAC4 chunk instead.
    dataView.setUint32(24, 0, true);
    parts.push(buffer);
    for (let chunk of chunks) {
        buffer = new ArrayBuffer(CHUNK_HEADER_SIZE);
        dataView = new DataView(buffer);
        dataView.setUint16(0, chunk.type, true);
        dataView.setUint16(2, 0, true); // reserved
        dataView.setUint32(4, chunk.blocks, true);
        dataView.setUint32(8, CHUNK_HEADER_SIZE + chunk.data.size, true);
        parts.push(buffer, chunk.data);
    }
    return new Blob(parts);
}
/**
 * Creates a sparse image from buffer containing raw image data.
 *
 * @param {Blob} blob - Blob containing the raw image data.
 * @returns {Promise<Blob>} Promise that resolves the blob containing the new sparse image.
 */
async function fromRaw(blob) {
    if (blob.size % 4096) {
        blob = new Blob([blob, new Uint8Array(4096 - blob.size % 4096)]);
    }
    let header = {
        blockSize: 4096,
        blocks: blob.size / 4096,
        chunks: 1,
        crc32: 0,
    };
    let chunks = [];
    while (blob.size > 0) {
        let chunkSize = Math.min(blob.size, RAW_CHUNK_SIZE);
        chunks.push({
            type: ChunkType.Raw,
            blocks: chunkSize / header.blockSize,
            data: blob.slice(0, chunkSize),
        });
        blob = blob.slice(chunkSize);
    }
    return createImage(header, chunks);
}
/**
 * Split a sparse image into smaller sparse images within the given size.
 * This takes a Blob instead of an ArrayBuffer because it may process images
 * larger than RAM.
 *
 * @param {Blob} blob - Blob containing the sparse image to split.
 * @param {number} splitSize - Maximum size per split.
 * @yields {Object} Data of the next split image and its output size in bytes.
 */
async function* splitBlob(blob, splitSize) {
    const safeSendValue = Math.floor(splitSize * (7 / 8));
    // Short-circuit if splitting isn't required
    if (blob.size <= splitSize) {
        yield {
            data: await readBlobAsBuffer(blob),
            bytes: blob.size,
        };
        return;
    }
    let headerData = await readBlobAsBuffer(blob.slice(0, FILE_HEADER_SIZE));
    let header = parseFileHeader(headerData);
    if (header === null) {
        throw new ImageError("Blob is not a sparse image");
    }
    // Remove CRC32 (if present), otherwise splitting will invalidate it
    header.crc32 = 0;
    blob = blob.slice(FILE_HEADER_SIZE);
    let splitChunks = [];
    let splitDataBytes = 0;
    for (let i = 0; i < header.chunks; i++) {
        let chunkHeaderData = await readBlobAsBuffer(blob.slice(0, CHUNK_HEADER_SIZE));
        let originalChunk = parseChunkHeader(chunkHeaderData);
        originalChunk.data = blob.slice(CHUNK_HEADER_SIZE, CHUNK_HEADER_SIZE + originalChunk.dataBytes);
        blob = blob.slice(CHUNK_HEADER_SIZE + originalChunk.dataBytes);
        if (originalChunk.type === ChunkType.Crc32) {
            continue;
        }
        let chunksToProcess = [];
        if (originalChunk.dataBytes > safeSendValue) {
            let originalDataBytes = originalChunk.dataBytes;
            let originalData = originalChunk.data;
            while (originalDataBytes > 0) {
                const toSend = Math.min(safeSendValue - safeSendValue % header.blockSize, originalDataBytes);
                chunksToProcess.push({
                    type: originalChunk.type,
                    dataBytes: toSend,
                    data: originalData.slice(0, toSend),
                    blocks: toSend / header.blockSize,
                });
                originalData = originalData.slice(toSend);
                originalDataBytes -= toSend;
            }
        }
        else {
            chunksToProcess.push(originalChunk);
        }
        for (const chunk of chunksToProcess) {
        let bytesRemaining = splitSize - calcChunksSize(splitChunks) - 2 * CHUNK_HEADER_SIZE;
        if (bytesRemaining >= chunk.dataBytes) {
            // Read the chunk and add it
            splitChunks.push(chunk);
            // Track amount of data written on the output device, in bytes
            splitDataBytes += chunk.blocks * header.blockSize;
        }
        else {
            // Out of space, finish this split
            // Blocks need to be calculated from chunk headers instead of going by size
            // because FILL and SKIP chunks cover more blocks than the data they contain.
            let splitBlocks = calcChunksBlockSize(splitChunks);
            splitChunks.push({
                type: ChunkType.Skip,
                blocks: header.blocks - splitBlocks,
                data: new Blob([]),
                dataBytes: 0,
            });
            let splitImage = await createImage(header, splitChunks);
            yield {
                data: await readBlobAsBuffer(splitImage),
                bytes: splitDataBytes,
            };
            // Start a new split. Every split is considered a full image by the
            // bootloader, so we need to skip the *total* written blocks.
            splitChunks = [
                {
                    type: ChunkType.Skip,
                    blocks: splitBlocks,
                    data: new Blob([]),
                    dataBytes: 0,
                },
                chunk,
            ];
            splitDataBytes = chunk.blocks * header.blockSize;
        }
        }
    }
    // Finish the final split if necessary
    if (splitChunks.length > 0 &&
        (splitChunks.length > 1 || splitChunks[0].type !== ChunkType.Skip)) {
        let splitImage = await createImage(header, splitChunks);
        yield {
            data: await readBlobAsBuffer(splitImage),
            bytes: splitDataBytes,
        };
    }
}

const USB_FILTER = { classCode: 0xff, subclassCode: 0x42, protocolCode: 0x03 };
const BULK_TRANSFER_SIZE = 16384;
const MAX_DOWNLOAD_SIZE = 256 * 1024 * 1024;
const GETVAR_TIMEOUT = 10000;
class FastbootError extends Error {
    constructor(status, message) {
        super(message ? `${status}: ${message}` : status);
        this.name = "FastbootError";
        this.status = status;
        this.bootloaderMessage = message;
    }
}
function findInterface(dev) {
    for (const c of dev.configurations) {
        for (const i of c.interfaces) {
            for (const a of i.alternates) {
                if (a.interfaceClass !== USB_FILTER.classCode || a.interfaceSubclass !== USB_FILTER.subclassCode || a.interfaceProtocol !== USB_FILTER.protocolCode) {
                    continue;
                }
                const epIn = a.endpoints.find(e => e.type === "bulk" && e.direction === "in");
                const epOut = a.endpoints.find(e => e.type === "bulk" && e.direction === "out");
                if (epIn && epOut) {
                    return { config: c.configurationValue, number: i.interfaceNumber, alternate: a.alternateSetting, epIn, epOut };
                }
            }
        }
    }
    return null;
}
async function imageSize(blob) {
    const h = blob.size < FILE_HEADER_SIZE ? null : parseFileHeader(await blob.slice(0, FILE_HEADER_SIZE).arrayBuffer());
    return h ? h.blocks * h.blockSize : blob.size;
}
class FastbootDevice {
    static async paired() {
        return (await navigator.usb.getDevices()).filter(findInterface);
    }
    static ask() {
        return navigator.usb.requestDevice({ filters: [USB_FILTER] });
    }
    constructor(onLog = () => { }) {
        this.device = null;
        this.onLog = onLog;
    }
    async open(dev) {
        const f = findInterface(dev);
        if (!f) {
            throw new Error("El dispositivo no esta en modo Fastboot");
        }
        this.device = dev;
        if (dev.opened) {
            await dev.close().catch(() => { });
        }
        await dev.open();
        await dev.reset().catch(() => { });
        if (dev.configuration?.configurationValue !== f.config) {
            await dev.selectConfiguration(f.config);
        }
        await dev.claimInterface(f.number);
        if (f.alternate) {
            await dev.selectAlternateInterface(f.number, f.alternate);
        }
        this.epIn = f.epIn.endpointNumber;
        this.epOut = f.epOut.endpointNumber;
        this.readSize = Math.max(256, f.epIn.packetSize);
    }
    async close() {
        await this.device?.close().catch(() => { });
        this.device = null;
    }
    async _write(data) {
        const r = await this.device.transferOut(this.epOut, data);
        if (r.status !== "ok") {
            throw new Error("Error USB: " + r.status);
        }
    }
    async _readResponse() {
        const res = { text: "" };
        for (;;) {
            const p = await this.device.transferIn(this.epIn, this.readSize);
            if (p.status !== "ok") {
                throw new Error("Error USB: " + p.status);
            }
            const r = new TextDecoder().decode(p.data), st = r.slice(0, 4), msg = r.slice(4);
            if (st === "INFO" || st === "TEXT") {
                res.text += msg + (st === "INFO" ? "\n" : "");
                this.onLog(msg);
            }
            else if (st === "OKAY") {
                res.text += msg;
                if (msg) {
                    this.onLog(msg);
                }
                return res;
            }
            else if (st === "DATA") {
                res.dataSize = msg;
                return res;
            }
            else {
                this.onLog("! " + r);
                throw new FastbootError(st, msg);
            }
        }
    }
    async runCommand(command) {
        const b = new TextEncoder().encode(command);
        if (b.length > 64) {
            throw new RangeError("Comando demasiado largo");
        }
        this.onLog("> " + command);
        await this._write(b);
        return this._readResponse();
    }
    async getVariable(name) {
        try {
            return (await runWithTimeout(this.runCommand("getvar:" + name), GETVAR_TIMEOUT)).text.trim() || null;
        }
        catch (e) {
            if (e instanceof FastbootError) {
                return null;
            }
            throw e;
        }
    }
    async _getDownloadSize() {
        const v = (await this.getVariable("max-download-size") || "").toLowerCase();
        return Math.min(Number(v) || parseInt(v, 16) || MAX_DOWNLOAD_SIZE, MAX_DOWNLOAD_SIZE);
    }
    async upload(buffer, onProgress = () => { }) {
        const n = buffer.byteLength;
        const r = await this.runCommand("download:" + n.toString(16).padStart(8, "0"));
        if (parseInt(r.dataSize, 16) !== n) {
            throw new Error("El telefono no acepto la descarga");
        }
        for (let i = 0; i < n; i += BULK_TRANSFER_SIZE) {
            if (i % (BULK_TRANSFER_SIZE * 16) === 0) {
                onProgress(i / n);
            }
            await this._write(new Uint8Array(buffer, i, Math.min(BULK_TRANSFER_SIZE, n - i)));
        }
        onProgress(1);
        await this._readResponse();
    }
    async flashBlob(partition, blob, onProgress = () => { }) {
        const max = await this._getDownloadSize();
        const total = await imageSize(blob);
        const sparse = parseFileHeader(await blob.slice(0, FILE_HEADER_SIZE).arrayBuffer()) !== null;
        if (await this.getVariable("is-logical:" + partition) === "yes") {
            await this.runCommand(`resize-logical-partition:${partition}:0`);
            await this.runCommand(`resize-logical-partition:${partition}:${total}`);
        }
        if (blob.size > max && !sparse) {
            blob = await fromRaw(blob);
        }
        let sent = 0;
        for await (const s of splitBlob(blob, max)) {
            await this.upload(s.data, p => onProgress(Math.min(1, (sent + p * s.bytes) / total)));
            await this.runCommand("flash:" + partition);
            sent += s.bytes;
        }
        onProgress(1);
    }
    async bootBlob(blob, onProgress) {
        await this.upload(await blob.arrayBuffer(), onProgress);
        await this.runCommand("boot");
    }
}

export { FastbootDevice, FastbootError, imageSize };
