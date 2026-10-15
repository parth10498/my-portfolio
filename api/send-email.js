import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, subject, message, intent } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const host = process.env.MAIL_HOST || 'smtp.gmail.com';
    const port = Number(process.env.MAIL_PORT) || 587;
    const user = process.env.MAIL_USERNAME || 'chaudhariparth9@gmail.com';
    const pass = process.env.MAIL_PASSWORD || 'yxsbmadeoxtseews';
    const fromAddr = process.env.MAIL_FROM_ADDRESS || 'chaudhariparth9@gmail.com';
    const fromName = process.env.MAIL_FROM_NAME || 'Parth Portfolio';

    const botToken = process.env.VITE_TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN || '8166877186:AAEhdUHLFjeualthA1t9xVMvhd7LeYMAZBU';
    const chatId = process.env.VITE_TELEGRAM_CHAT_ID || process.env.TELEGRAM_CHAT_ID || '675436492';

    const escapeHtml = (str) => {
      if (!str) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    };

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: false,
      auth: { user, pass }
    });

    // 1. Prepare Email dispatch
    const emailPromise = transporter.sendMail({
      from: `"${fromName}" <${fromAddr}>`,
      to: 'chaudhariparth9@gmail.com',
      replyTo: email,
      subject: `🚀 Portfolio Message from ${name}: ${subject || intent || 'General Inquiry'}`,
      text: `New message received from your portfolio website:\n\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Inquiry Type: ${intent || 'N/A'}\n` +
        `Subject: ${subject || 'N/A'}\n\n` +
        `Message:\n${message}\n\n` +
        `---\nSent from Parth Chaudhari Portfolio Contact Form`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff; color: #1e293b;">
          <h2 style="color: #FF2D20; margin-top: 0; font-size: 20px; font-weight: 800; border-bottom: 2px solid #f1f5f9; padding-bottom: 12px;">🚀 New Portfolio Message</h2>
          <div style="margin: 16px 0; font-size: 14px; line-height: 1.6;">
            <p><strong>Sender Name:</strong> ${name}</p>
            <p><strong>Sender Email:</strong> <a href="mailto:${email}" style="color: #06B6D4; text-decoration: none;">${email}</a></p>
            <p><strong>Inquiry Type:</strong> <span style="background: #f1f5f9; padding: 3px 8px; border-radius: 4px; font-weight: 600;">${intent || 'N/A'}</span></p>
            <p><strong>Subject:</strong> ${subject || 'N/A'}</p>
          </div>
          <div style="background: #f8fafc; padding: 16px; border-radius: 8px; border-left: 4px solid #FF2D20; margin-top: 16px;">
            <strong style="color: #475569; display: block; margin-bottom: 6px; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em;">Message Body:</strong>
            <div style="white-space: pre-wrap; font-size: 14px; color: #0f172a; line-height: 1.6;">${message}</div>
          </div>
          <div style="margin-top: 24px; font-size: 12px; color: #94a3b8; border-top: 1px solid #f1f5f9; padding-top: 12px;">
            Sent automatically from Parth Chaudhari's Portfolio Contact Form • Reply directly to this email to reach ${name}.
          </div>
        </div>
      `
    });

    // 2. Prepare Telegram dispatch (safe HTML formatting)
    let telegramPromise = Promise.resolve({ ok: true, skipped: true });
    if (botToken && chatId) {
      const tgHtml = 
        `🚀 <b>New Portfolio Inquiry</b>\n\n` +
        `👤 <b>Name:</b> ${escapeHtml(name)}\n` +
        `📧 <b>Email:</b> ${escapeHtml(email)}\n` +
        `🎯 <b>Intent:</b> ${escapeHtml(intent || 'General Inquiry')}\n` +
        `📌 <b>Subject:</b> ${escapeHtml(subject || 'N/A')}\n\n` +
        `💬 <b>Message:</b>\n${escapeHtml(message)}`;

      telegramPromise = fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: tgHtml,
          parse_mode: 'HTML'
        })
      }).then(r => r.json()).catch(err => ({ ok: false, error: err.message }));
    }

    const [emailResult, tgResult] = await Promise.allSettled([emailPromise, telegramPromise]);

    return res.status(200).json({ 
      ok: true, 
      message: 'Alerts delivered successfully via Email & Telegram',
      emailSent: emailResult.status === 'fulfilled',
      telegramSent: tgResult.status === 'fulfilled' && (tgResult.value?.ok || tgResult.value?.skipped)
    });
  } catch (error) {
    console.error('Serverless sendMail error:', error);
    return res.status(500).json({ ok: false, error: error.message });
  }
}
