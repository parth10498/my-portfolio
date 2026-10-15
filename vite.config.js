import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import nodemailer from 'nodemailer';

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

            const host = process.env.MAIL_HOST || 'smtp.gmail.com';
            const port = Number(process.env.MAIL_PORT) || 587;
            const user = process.env.MAIL_USERNAME || 'chaudhariparth9@gmail.com';
            const pass = process.env.MAIL_PASSWORD || 'yxsbmadeoxtseews';
            const fromAddr = process.env.MAIL_FROM_ADDRESS || 'chaudhariparth9@gmail.com';
            const fromName = process.env.MAIL_FROM_NAME || 'Parth Portfolio';

            const transporter = nodemailer.createTransport({
              host,
              port,
              secure: false,
              auth: { user, pass }
            });

            await transporter.sendMail({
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

            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: true, message: 'Email delivered successfully' }));
          } catch (err) {
            console.error('SMTP Send Error:', err);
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
