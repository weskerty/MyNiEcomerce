#!/bin/sh

A1="$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)"
S1="$A1/../../../sw.js"
T1="$(mktemp)"
trap 'rm -f "$T1"' EXIT
trap 'rm -f "$T1"; exit 1' INT TERM

B1='
MiniSearch/index.js|https://cdn.jsdelivr.net/npm/minisearch@7/dist/umd/index.min.js
MarkDownIT/markdown-it.min.js|https://cdn.jsdelivr.net/npm/markdown-it@15/dist/browser/markdown-it.umd.min.js
MarkDownIT/markdownItAnchor.umd.min.js|https://cdn.jsdelivr.net/npm/markdown-it-anchor@10/dist/markdownItAnchor.umd.js
MarkDownIT/LICENCE.md|https://cdn.jsdelivr.net/npm/markdown-it@15/LICENSE
EasyMDE/easymde.min.js|https://cdn.jsdelivr.net/npm/easymde@2/dist/easymde.min.js
EasyMDE/easymde.min.css|https://cdn.jsdelivr.net/npm/easymde@2/dist/easymde.min.css
DOMPurify/purify.min.js|https://cdn.jsdelivr.net/npm/dompurify@3/dist/purify.min.js
Leaflet/leaflet.js|https://cdn.jsdelivr.net/npm/leaflet@1/dist/leaflet.js
Leaflet/leaflet.css|https://cdn.jsdelivr.net/npm/leaflet@1/dist/leaflet.css
Leaflet/leaflet.markercluster.js|https://cdn.jsdelivr.net/npm/leaflet.markercluster@1/dist/leaflet.markercluster.js
Leaflet/MarkerCluster.css|https://cdn.jsdelivr.net/npm/leaflet.markercluster@1/dist/MarkerCluster.css
Leaflet/MarkerCluster-LICENCE.txt|https://cdn.jsdelivr.net/npm/leaflet.markercluster@1/MIT-LICENCE.txt
Cropper/cropper.min.js|https://cdn.jsdelivr.net/npm/cropperjs@1/dist/cropper.min.js
Cropper/cropper.min.css|https://cdn.jsdelivr.net/npm/cropperjs@1/dist/cropper.min.css
Html5Qrcode/html5-qrcode.min.js|https://cdn.jsdelivr.net/npm/html5-qrcode@2/html5-qrcode.min.js
FFmpeg/ffmpeg.js|https://cdn.jsdelivr.net/npm/@ffmpeg/ffmpeg@0.12.15/dist/umd/ffmpeg.js
FFmpeg/814.ffmpeg.js|https://cdn.jsdelivr.net/npm/@ffmpeg/ffmpeg@0.12.15/dist/umd/814.ffmpeg.js
FFmpeg/LICENSE|https://cdn.jsdelivr.net/gh/ffmpegwasm/ffmpeg.wasm@main/LICENSE
'

echo "$B1" | while IFS='|' read -r C1 C2; do
	[ -z "$C1" ] && continue
	D1="$A1/$C1"
	if ! curl -fsSL "$C2" -o "$T1" || [ ! -s "$T1" ]; then echo "ERROR        $C1"; continue; fi
	if cmp -s "$T1" "$D1"; then echo "igual        $C1"; continue; fi
	mkdir -p "$(dirname "$D1")"
	cat "$T1" > "$D1"
	[ "$(id -u)" = 0 ] && chown --reference="$A1" "$(dirname "$D1")" "$D1"
	if grep -qF "lib/$C1'" "$S1"; then echo "ACTUALIZADO  $C1 -> subir PERM_C en sw.js"; else echo "ACTUALIZADO  $C1 -> subir V en sw.js"; fi
done

V1="$(sed -n 's/^nostr-tools \([0-9.]*\)$/\1/p' "$A1/Noble/LICENSE")"
V2="$(curl -fsSL https://registry.npmjs.org/nostr-tools/latest | grep -o '"version":"[^"]*"' | head -1 | cut -d'"' -f4)"
if [ -z "$V2" ]; then echo "ERROR        Noble/noble.mjs (sin respuesta de npm)"
elif [ "$V1" = "$V2" ]; then echo "igual        Noble/noble.mjs (nostr-tools $V1)"
else echo "AVISO        Noble/noble.mjs: nostr-tools $V1 -> $V2. Rearmar con compilar.sh de la receta noble y subir V en sw.js"; fi
