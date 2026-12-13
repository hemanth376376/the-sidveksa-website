import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const port = Number(process.env.PORT || 3001);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: '1mb' }));

async function sendWhatsAppMessage(body) {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!token || !phoneId) {
    const error = new Error('WhatsApp Cloud API is not configured');
    error.statusCode = 503;
    throw error;
  }

  const to = process.env.WHATSAPP_TO_PHONE || body.phone;
  if (!to) {
    const error = new Error('Recipient phone number is required');
    error.statusCode = 400;
    throw error;
  }

  const message = [
    'New website enquiry',
    `Name: ${body.name || '-'}`,
    `Email: ${body.email || '-'}`,
    `Phone: ${body.phone || '-'}`,
    `Service: ${body.service || '-'}`,
    `Project: ${body.description || '-'}`,
  ].join('\n');

  const response = await fetch(`https://graph.facebook.com/v22.0/${phoneId}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: String(to).replace(/\D/g, ''),
      type: 'text',
      text: { preview_url: false, body: message },
    }),
  });

  const result = await response.json();
  if (!response.ok) {
    const error = new Error(result.error?.message || 'WhatsApp API request failed');
    error.statusCode = response.status;
    throw error;
  }

  return result;
}

app.post('/api/whatsapp/send', async (request, response) => {
  try {
    const result = await sendWhatsAppMessage(request.body);
    response.status(200).json({ ok: true, result });
  } catch (error) {
    response.status(error.statusCode || 500).json({
      ok: false,
      error: error.message,
    });
  }
});

app.post('/api/contact/contact', async (request, response) => {
  const data = request.body || {};
  const conversation = data.conversation || {};
  const user = data.user || {};
  const fields = conversation.data || {};

  try {
    await sendWhatsAppMessage({
      name: user.name,
      email: user.email,
      phone: fields['Phone Number'],
      service: fields['Service Required'],
      description: conversation.messages_attributes?.[0]?.body,
    });
    response.status(200).json({ ok: true });
  } catch (error) {
    response.status(error.statusCode || 500).json({
      ok: false,
      error: error.message,
    });
  }
});

app.use(express.static(path.join(__dirname, 'dist')));
app.get('/{*path}', (_request, response) => {
  response.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(port, '127.0.0.1', () => {
  console.log(`Sidveksa server listening on http://127.0.0.1:${port}`);
});
