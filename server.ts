import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import nodemailer from 'nodemailer';

dotenv.config({ path: '.env.local' });
dotenv.config();

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_PORT = Number(process.env.PORT) || 3000;
const DEFAULT_EMAIL = 'rameshairfan09@gmail.com';
const PORTFOLIO_OWNER = 'Ramesha Irfan';

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  botCheck?: unknown;
  pageUrl?: unknown;
}

function readLocalEnv(): Record<string, string> {
  try {
    const envPath = path.resolve(currentDir, '.env.local');
    if (!fs.existsSync(envPath)) {
      return {};
    }
    return dotenv.parse(fs.readFileSync(envPath, 'utf8'));
  } catch {
    return {};
  }
}

function getMailConfig() {
  const localEnv = readLocalEnv();
  const gmailUser =
    localEnv.GMAIL_USER?.trim() ||
    process.env.GMAIL_USER?.trim() ||
    DEFAULT_EMAIL;
  const gmailAppPassword = (
    localEnv.GMAIL_APP_PASSWORD ||
    process.env.GMAIL_APP_PASSWORD ||
    ''
  )
    .replace(/\s+/g, '')
    .trim();
  const receiverEmail =
    localEnv.CONTACT_RECEIVER_EMAIL?.trim() ||
    process.env.CONTACT_RECEIVER_EMAIL?.trim() ||
    gmailUser;

  return { gmailUser, gmailAppPassword, receiverEmail };
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmailHtml(params: {
  senderName: string;
  senderEmail: string;
  subjectText: string;
  messageText: string;
  submittedAt: string;
  pageUrl: string;
}): string {
  const {
    senderName,
    senderEmail,
    subjectText,
    messageText,
    submittedAt,
    pageUrl,
  } = params;

  const formattedMessage = escapeHtml(messageText).replace(/\r?\n/g, '<br />');

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#F8F4EC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#10243F;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#FFFDF7;border:1px solid #C5A568;border-radius:10px;overflow:hidden;">
      <tr>
        <td style="background-color:#10243F;padding:20px 24px;border-bottom:2px solid #C5A568;">
          <p style="margin:0;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#F5D547;font-weight:700;">
            Portfolio Contact Notification
          </p>
          <h1 style="margin:6px 0 0;font-size:20px;color:#FFFDF7;font-weight:700;">
            New Message from Your Portfolio
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
            <tr>
              <td style="padding:8px 0;width:120px;color:#6D6A63;font-weight:600;vertical-align:top;">Source</td>
              <td style="padding:8px 0;color:#10243F;font-weight:600;">${escapeHtml(PORTFOLIO_OWNER)} — Portfolio Website</td>
            </tr>
            <tr>
              <td style="padding:8px 0;border-top:1px solid #E9D7B8;color:#6D6A63;font-weight:600;vertical-align:top;">From</td>
              <td style="padding:8px 0;border-top:1px solid #E9D7B8;color:#10243F;">
                <strong>${escapeHtml(senderName)}</strong> &lt;<a href="mailto:${escapeHtml(senderEmail)}" style="color:#10243F;">${escapeHtml(senderEmail)}</a>&gt;
              </td>
            </tr>
            <tr>
              <td style="padding:8px 0;border-top:1px solid #E9D7B8;color:#6D6A63;font-weight:600;vertical-align:top;">Subject</td>
              <td style="padding:8px 0;border-top:1px solid #E9D7B8;color:#10243F;">${escapeHtml(subjectText)}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;border-top:1px solid #E9D7B8;color:#6D6A63;font-weight:600;vertical-align:top;">Sent At</td>
              <td style="padding:8px 0;border-top:1px solid #E9D7B8;color:#10243F;">${escapeHtml(submittedAt)}</td>
            </tr>
            ${
              pageUrl
                ? `<tr>
              <td style="padding:8px 0;border-top:1px solid #E9D7B8;color:#6D6A63;font-weight:600;vertical-align:top;">Page URL</td>
              <td style="padding:8px 0;border-top:1px solid #E9D7B8;color:#10243F;word-break:break-all;">${escapeHtml(pageUrl)}</td>
            </tr>`
                : ''
            }
          </table>

          <div style="margin-top:20px;padding:16px 18px;background-color:#F8F4EC;border:1px solid #E9D7B8;border-left:4px solid #C5A568;border-radius:6px;">
            <p style="margin:0 0 8px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#6D6A63;">
              Message
            </p>
            <p style="margin:0;font-size:14px;line-height:1.65;color:#10243F;">
              ${formattedMessage}
            </p>
          </div>

          <p style="margin:18px 0 0;font-size:12px;color:#6D6A63;">
            Tip: Click <strong>Reply</strong> in Gmail to respond directly to ${escapeHtml(senderEmail)}.
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

async function handleContactPost(req: Request, res: Response) {
  const body = (req.body ?? {}) as ContactPayload;

  if (body.botCheck === true) {
    return res.status(200).json({ ok: true, message: 'Message received.' });
  }

  const rawName = typeof body.name === 'string' ? body.name.trim() : '';
  const rawEmail = typeof body.email === 'string' ? body.email.trim() : '';
  const rawSubject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';
  const rawPageUrl = typeof body.pageUrl === 'string' ? body.pageUrl.trim() : '';

  if (!rawName || !rawEmail || !rawMessage) {
    return res.status(400).json({
      ok: false,
      error: 'Please fill in your name, email address, and message.',
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail)) {
    return res.status(400).json({
      ok: false,
      error: 'Please enter a valid email address.',
    });
  }

  if (
    rawName.length > 120 ||
    rawEmail.length > 254 ||
    rawSubject.length > 200 ||
    rawMessage.length > 5000
  ) {
    return res.status(400).json({
      ok: false,
      error: 'Message details exceed allowed character limits.',
    });
  }

  const { gmailUser, gmailAppPassword, receiverEmail } = getMailConfig();
  if (
    !gmailAppPassword ||
    gmailAppPassword === 'YOUR_16_CHAR_GMAIL_APP_PASSWORD'
  ) {
    return res.status(503).json({
      ok: false,
      code: 'SMTP_NOT_CONFIGURED',
      error: `Gmail SMTP is not configured yet. Add your 16-character GMAIL_APP_PASSWORD in .env.local to deliver messages directly to ${receiverEmail}.`,
    });
  }

  const safeName = sanitizeHeader(rawName);
  const safeReplyToName = safeName.replace(/"/g, '');
  const safeSubject = sanitizeHeader(rawSubject || 'New Inquiry');
  const submittedAt = new Date().toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });

  const plainText = [
    `Source: ${PORTFOLIO_OWNER} — Portfolio Website (Contact Form)`,
    `From: ${safeName} <${rawEmail}>`,
    `Subject: ${safeSubject}`,
    `Sent At: ${submittedAt}`,
    rawPageUrl ? `Page URL: ${rawPageUrl}` : '',
    '',
    'Message:',
    rawMessage,
  ]
    .filter(Boolean)
    .join('\n');

  try {
    await transporter.sendMail({
      from: `"${PORTFOLIO_OWNER} Portfolio" <${gmailUser}>`,
      to: receiverEmail,
      replyTo: safeReplyToName
        ? `"${safeReplyToName}" <${rawEmail}>`
        : rawEmail,
      subject: `[Portfolio Message] ${safeSubject} — from ${safeName}`,
      text: plainText,
      html: buildEmailHtml({
        senderName: rawName,
        senderEmail: rawEmail,
        subjectText: rawSubject || 'New Inquiry',
        messageText: rawMessage,
        submittedAt,
        pageUrl: rawPageUrl,
      }),
    });

    return res.status(200).json({
      ok: true,
      message: 'Message sent successfully.',
    });
  } catch (error) {
    const err = error as { code?: string; responseCode?: number; message?: string };
    console.error('[contact-mailer] Failed to send email:', err?.message || error);

    if (err?.code === 'EAUTH' || err?.responseCode === 535) {
      return res.status(502).json({
        ok: false,
        code: 'SMTP_AUTH_FAILED',
        error:
          'Gmail login failed. Make sure 2-Step Verification is enabled on your Google account and GMAIL_APP_PASSWORD in .env.local is a valid 16-character App Password.',
      });
    }

    return res.status(500).json({
      ok: false,
      error:
        'Could not send your message via Gmail SMTP right now. Please try again or use your email app.',
    });
  }
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  const isProd =
    process.env.NODE_ENV === 'production' || process.argv.includes('--prod');

  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    const { gmailAppPassword } = getMailConfig();
    res.json({
      ok: true,
      smtpConfigured: Boolean(
        gmailAppPassword &&
          gmailAppPassword !== 'YOUR_16_CHAR_GMAIL_APP_PASSWORD'
      ),
    });
  });

  app.post('/api/contact', handleContactPost);

  if (isProd) {
    const distDir = path.resolve(currentDir, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr:
          process.env.DISABLE_HMR === 'true'
            ? false
            : { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  httpServer.listen(DEFAULT_PORT, '0.0.0.0', () => {
    console.log(
      `Portfolio server ready at http://localhost:${DEFAULT_PORT}/ (${isProd ? 'production' : 'development'})`
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
