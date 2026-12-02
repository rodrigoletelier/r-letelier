// Entrega la clave pública (site key) de Turnstile al navegador. No es secreta.
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=300');
  res.status(200).json({ siteKey: process.env.TURNSTILE_SITE_KEY || null });
};
