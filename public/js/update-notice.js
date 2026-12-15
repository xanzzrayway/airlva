// Pemberitahuan: versi website tidak diupdate lagi, arahkan ke aplikasi (APK terbaru dari workflow GitHub)
(function () {
  var URL_APK = '/api/apk'; // diunduh langsung dari domain ini
  var css = '#upd{position:fixed;z-index:99999;left:12px;right:12px;top:calc(env(safe-area-inset-top,0px) + 10px);' +
    'display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:20px;background:#fff;color:#141414;' +
    'border:1px solid #cfe0fb;box-shadow:0 8px 28px rgba(37,99,235,.18);font:14px/1.35 system-ui,sans-serif;animation:updin .4s both}' +
    '#upd b{display:block;font-size:15px}#upd span{color:#6b7280;font-size:13px}#upd .t{flex:1;min-width:0}' +
    '#upd a{flex:none;background:#2563eb;color:#fff;text-decoration:none;font-weight:600;padding:10px 18px;border-radius:999px}' +
    '@keyframes updin{from{transform:translateY(-16px);opacity:0}to{transform:none;opacity:1}}';
  var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
  var d = document.createElement('div'); d.id = 'upd';
  d.innerHTML = '<div class="t"><b>Versi Website sudah tidak mendapatkan update</b><span>Unduh versi aplikasi sekarang.</span></div>' +
    '<a href="' + URL_APK + '" download="AirLva.apk">Unduh</a>';
  function add() { document.body.appendChild(d); }
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
