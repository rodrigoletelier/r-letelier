// Protección anti-spam compartida por los formularios (contacto e informe).
// 1) Honeypot: campo "website" oculto que solo llenan los bots.
// 2) Tiempo mínimo: un humano no envía el formulario en menos de 3 segundos.
// 3) Cloudflare Turnstile: se verifica el token en el servidor si existe TURNSTILE_SECRET_KEY.
const MIN_MS = 3000;

async function checkBot(req, body) {
  const b = body || {};
  if (b.website) return { ok: false, silent: true, why: 'honeypot' };
  const t = Number(b.t);
  if (!Number.isFinite(t) || t <= 0) return { ok: false, why: 'missing' };
  if (t < MIN_MS) return { ok: false, silent: true, why: 'fast' };

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: true, why: 'no-turnstile' };

  const token = String(b.token || '');
  if (!token || token.length > 2048) return { ok: false, why: 'captcha' };
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  try {
    const form = new URLSearchParams({ secret, response: token });
    if (ip) form.append('remoteip', ip);
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
    const j = await r.json();
    if (j.success) return { ok: true, why: 'turnstile' };
    console.warn('antibot: Turnstile rechazó', (j['error-codes'] || []).join(','));
    return { ok: false, why: 'captcha' };
  } catch (e) {
    console.error('antibot: no se pudo verificar Turnstile', e.message);
    return { ok: false, why: 'captcha' };
  }
}

module.exports = { checkBot };
