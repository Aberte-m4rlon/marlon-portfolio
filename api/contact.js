import { metric } from '@vercel/functions';

const TARGET_EMAIL = 'abertemarlonjr@gmail.com';
const SITE_ORIGIN = 'https://marlon-portfolio-gamma-mauve.vercel.app';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const startedAt = performance.now();
  let outcome = 'error';
  let provider = 'none';

  try {
    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        outcome = 'invalid';
        return res.status(400).json({ ok: false, error: 'Invalid JSON payload' });
      }
    }

    const name = String(body?.name || '').trim().slice(0, 120);
    const email = String(body?.email || '').trim().slice(0, 160);
    const organization = String(body?.organization || '').trim().slice(0, 140);
    const track = String(body?.track || 'Portfolio Inquiry').trim().slice(0, 80);
    const message = String(body?.message || '').trim().slice(0, 4000);
    const honey = String(body?._honey || '').trim();

    if (honey) {
      outcome = 'spam_blocked';
      provider = 'honeypot';
      return res.status(200).json({ ok: true, provider: 'honeypot', message: 'Received.' });
    }

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
      outcome = 'invalid';
      return res.status(400).json({ ok: false, error: 'Please provide your name, a valid email address, and a message.' });
    }

    const subject = `[Portfolio · ${track}] Message from ${name}${organization ? ` (${organization})` : ''}`;

    // 1) Preferred path if RESEND_API_KEY is configured on Vercel
    if (process.env.RESEND_API_KEY) {
      try {
        const resendRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
            to: [TARGET_EMAIL],
            reply_to: email,
            subject,
            text: `Track: ${track}\nFrom: ${name} <${email}>${organization ? `\nOrganization: ${organization}` : ''}\n\n${message}`,
          }),
        });
        const resendData = await resendRes.json().catch(() => ({}));
        if (resendRes.ok) {
          outcome = 'success';
          provider = 'resend';
          return res.status(200).json({
            ok: true,
            provider: 'resend',
            message: `Message sent directly to ${TARGET_EMAIL}!`,
          });
        }
        console.error('Resend error:', resendRes.status, resendData);
      } catch (err) {
        console.error('Resend exception:', err);
      }
    }

    // 2) Zero-config relay via FormSubmit AJAX endpoint
    try {
      const originHeader = req.headers.origin || SITE_ORIGIN;
      const refererHeader = req.headers.referer || `${originHeader}/`;

      const fsRes = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Origin: originHeader,
          Referer: refererHeader,
          'User-Agent': req.headers['user-agent'] || 'Mozilla/5.0',
        },
        body: JSON.stringify({
          name,
          email,
          organization: organization || '—',
          track,
          message,
          _replyto: email,
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const rawText = await fsRes.text();
      let data = {};
      try {
        data = JSON.parse(rawText);
      } catch {
        outcome = 'relay_challenge';
        provider = 'formsubmit';
        return res.status(200).json({ ok: false, fallbackBrowser: true, error: 'Upstream relay requires browser submit' });
      }

      const successFlag = data.success === true || data.success === 'true';
      const msgLower = String(data.message || '').toLowerCase();
      if (successFlag) {
        outcome = 'success';
        provider = 'formsubmit';
        return res.status(200).json({
          ok: true,
          provider: 'formsubmit',
          message: `Message delivered to ${TARGET_EMAIL}!`,
        });
      }
      if (msgLower.includes('activation') || msgLower.includes('confirm')) {
        outcome = 'activation_pending';
        provider = 'formsubmit';
        return res.status(200).json({
          ok: true,
          needsActivation: true,
          provider: 'formsubmit',
          message: data.message,
        });
      }

      outcome = 'relay_error';
      provider = 'formsubmit';
      return res.status(200).json({
        ok: false,
        fallbackBrowser: true,
        error: data.message || 'Delivery relay rejected the request',
      });
    } catch (err) {
      console.error('FormSubmit relay error:', err);
      outcome = 'relay_error';
      provider = 'formsubmit';
      return res.status(200).json({ ok: false, fallbackBrowser: true, error: 'Relay network error' });
    }
  } finally {
    metric('contact.submissions', 1, { outcome, provider });
    metric('contact.duration_ms', performance.now() - startedAt, { outcome, provider });
  }
}
