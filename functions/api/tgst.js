const RH = { 'Content-Type': 'application/json', 'cache-control': 'no-store' };

export async function onRequestPost({ request, env }) {
  const ct = request.headers.get('content-type') || '';
  if (!ct.includes('multipart/form-data')) return new Response('', { status: 400, headers: RH });
  try {
    const r = await fetch(`${env.SERVER_URL}/tgst/up`, { method: 'POST', headers: { 'x-bridge-key': env.BRIDGE_KEY, 'content-type': ct, 'x-fwip': request.headers.get('cf-connecting-ip') || '' }, body: request.body });
    return new Response(await r.text(), { status: r.status, headers: RH });
  } catch {
    return new Response(JSON.stringify({ error: 'Error Stickers' }), { status: 502, headers: RH });
  }
}
