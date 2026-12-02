const { checkBot } = require('./_antibot.js');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const bot = await checkBot(req, req.body);
  if (!bot.ok) {
    if (bot.silent) {
      res.status(200).json({ ok: true });
      return;
    }
    res.status(400).json({ error: bot.why });
    return;
  }

  const { name, email, company, message } = req.body || {};
  if (!name || !email || !message) {
    res.status(400).json({ error: 'Faltan campos requeridos' });
    return;
  }
  if (String(name).length > 120 || String(email).length > 200 || String(company || '').length > 160 || String(message).length > 5000 ||
      !/^[^\s@<>]{1,64}@[^\s@<>]{1,190}\.[a-z]{2,}$/i.test(String(email))) {
    res.status(400).json({ error: 'Datos no válidos' });
    return;
  }

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Formulario rodrigoletelier.cl <formulario@mail.rodrigoletelier.cl>',
        to: ['hola@rodrigoletelier.cl'],
        reply_to: email,
        subject: `Nuevo contacto de ${name}${company ? ' - ' + company : ''}`,
        text: `Nombre: ${name}\nEmail: ${email}\nEmpresa: ${company || '-'}\n\nMensaje:\n${message}`,
      }),
    });

    if (!r.ok) {
      res.status(502).json({ error: 'No se pudo enviar el correo' });
      return;
    }
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: 'Error interno' });
  }
};
