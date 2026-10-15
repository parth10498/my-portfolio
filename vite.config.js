import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import nodemailer from 'nodemailer';
import trackVisitorHandler from './api/track-visitor.js';

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function smtpEmailPlugin() {
  return {
    name: 'smtp-email-server',
    configureServer(server) {
      server.middlewares.use('/api/send-email', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        let body = '';
        req.on('data', chunk => {
          body += chunk.toString();
        });

        req.on('end', async () => {
          try {
            const data = JSON.parse(body || '{}');
            const { name, email, subject, message, intent } = data;

            if (!name || !email || !message) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ ok: false, error: 'Missing required fields' }));
              return;
            }

            const host = process.env.MAIL_HOST || 'smtp.gmail.com';
            const port = Number(process.env.MAIL_PORT) || 587;
            const user = process.env.MAIL_USERNAME || 'chaudhariparth9@gmail.com';
            const pass = process.env.MAIL_PASSWORD || 'yxsbmadeoxtseews';
            const fromAddr = process.env.MAIL_FROM_ADDRESS || 'chaudhariparth9@gmail.com';
            const fromName = process.env.MAIL_FROM_NAME || 'Parth Portfolio';

            const botToken = process.env.VITE_TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN || '8166877186:AAEhdUHLFjeualthA1t9xVMvhd7LeYMAZBU';
            const chatId = process.env.VITE_TELEGRAM_CHAT_ID || process.env.TELEGRAM_CHAT_ID || '675436492';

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

            // 2. Prepare Telegram dispatch (using HTML formatting so special characters never crash the parser)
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
            console.log('[Notification Dispatch]', {
              email: emailResult.status === 'fulfilled' ? 'Sent' : emailResult.reason,
              telegram: tgResult.status === 'fulfilled' ? tgResult.value : tgResult.reason
            });

            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ 
              ok: true, 
              message: 'Alerts delivered successfully via Email & Telegram',
              emailSent: emailResult.status === 'fulfilled',
              telegramSent: tgResult.status === 'fulfilled' && (tgResult.value?.ok || tgResult.value?.skipped)
            }));
          } catch (err) {
            console.error('SMTP & Telegram Dispatch Error:', err);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: false, error: err.message }));
          }
        });
      });

      server.middlewares.use('/api/track-visitor', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        let body = '';
        req.on('data', chunk => {
          body += chunk.toString();
        });

        req.on('end', async () => {
          try {
            const data = JSON.parse(body || '{}');
            const parsedReq = {
              method: req.method,
              headers: req.headers,
              socket: req.socket,
              body: data
            };
            const parsedRes = {
              status(code) {
                res.statusCode = code;
                return this;
              },
              json(payload) {
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(payload));
              }
            };
            await trackVisitorHandler(parsedReq, parsedRes);
          } catch (err) {
            console.error('Vite /api/track-visitor error:', err);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: false, error: err.message }));
          }
        });
      });
    }
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  process.env = { ...process.env, ...env };

  return {
    plugins: [react(), smtpEmailPlugin()],
  };
});
