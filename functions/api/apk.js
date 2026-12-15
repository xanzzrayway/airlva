// /api/apk        -> unduh APK terbaru langsung dari domain ini (file .apk, bukan zip)
// /api/apk?v=1    -> {"build": N} nomor build terbaru, dipakai aplikasi untuk cek update
// Sumbernya GitHub Release yang dibuat workflow. Repo privat? isi secret GITHUB_TOKEN di Cloudflare.
const json = (o, s = 200) =>
  new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export async function onRequestGet({ request, env }) {
  const repo = env.APK_REPO || 'xanzzrayway/airapk';
  const h = { 'User-Agent': 'airlva', Accept: 'application/vnd.github+json' };
  if (env.GITHUB_TOKEN) h.Authorization = 'Bearer ' + env.GITHUB_TOKEN;
  let rel;
  try {
    const r = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers: h, cf: { cacheTtl: 60, cacheEverything: true } });
    if (!r.ok) return json({ error: 'Rilis belum tersedia (' + r.status + ')' }, 502);
    rel = await r.json();
  } catch (e) { return json({ error: 'Gagal menghubungi GitHub' }, 502); }
  const build = parseInt(String(rel.tag_name || '').replace(/\D/g, ''), 10) || 0;
  if (new URL(request.url).searchParams.has('v')) return json({ build });
  const a = (rel.assets || []).find((x) => x.name === 'AirLva.apk');
  if (!a) return json({ error: 'File APK belum ada di rilis' }, 404);
  const f = await fetch(a.url, { headers: { ...h, Accept: 'application/octet-stream' }, redirect: 'follow' });
  if (!f.ok) return json({ error: 'Gagal mengambil APK (' + f.status + ')' }, 502);
  const out = {
    'Content-Type': 'application/vnd.android.package-archive',
    'Content-Disposition': 'attachment; filename="AirLva.apk"',
    'Cache-Control': 'no-store',
  };
  const len = f.headers.get('content-length');
  if (len) out['Content-Length'] = len;
  return new Response(f.body, { headers: out });
}
