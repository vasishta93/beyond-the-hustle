import { put } from '@vercel/blob';
import { saveApplication } from '../lib/applications-sheet.js';
import { events } from '../lib/events.js';
import { readRequest } from '../lib/request.js';

// Logs never include what someone typed, only which step failed.
async function backUp(record) {
  try {
    await put(`applications/${record.requestId}.json`, JSON.stringify(record), { access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: false, abortSignal: AbortSignal.timeout(8000) });
  } catch (error) {
    // A retry finds its own earlier backup, which is fine.
    if (!/already exists/i.test(error.message)) console.error('Request backup failed:', error.constructor.name);
  }
}

async function sendEmail(kind, requestId, email) {
  if (!process.env.RESEND_API_KEY || !process.env.RETREAT_FROM_EMAIL) return false;
  try {
    const reply = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(5000),
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json', 'Idempotency-Key': `application-${kind}/${requestId}` },
      body: JSON.stringify({ from: process.env.RETREAT_FROM_EMAIL, ...email })
    });
    if (!reply.ok) {
      console.error(`Email provider refused the ${kind}:`, reply.status);
      return false;
    }
    // Accepted is not delivered. The ID finds this email in Resend's own log.
    const { id } = await reply.json().catch(() => ({}));
    console.log(`Email provider accepted the ${kind}:`, id);
    return true;
  } catch {
    console.error(`Sending the ${kind} failed`);
    return false;
  }
}

// Alerts go here, and so do replies to a receipt.
const hostsAddress = 'hello@vasishtachary.com';

const sendReceipt = record => sendEmail('receipt', record.requestId, {
  to: [record.email],
  reply_to: hostsAddress,
  subject: 'We’ve got your request',
  text: `Hi there,\n\n${events[record.event].receipt}\n\nIf you have a question, message Seema on WhatsApp: https://wa.me/918826134311\n\nWarmly,\nSeema and Vasishta\nBeyond the Hustle`
});

// Tells the hosts someone is waiting.
function sendAlert(record) {
  const event = events[record.event];
  const lines = [
    `Experience: ${event.name}`,
    `Name: ${record.name}`,
    `WhatsApp: https://wa.me/${record.phone.slice(1)}`,
    `Email: ${record.email}`,
    `What they do: ${record.work}`,
    `City: ${record.city}`,
    record.room && `Room: ${record.room}`,
    record.diet && `Dietary needs: ${record.diet}`,
    `Hoping for: ${record.goal}`,
    record.project && `Working on: ${record.project}`,
    record.heard && `Heard from: ${record.heard}`
  ].filter(Boolean);
  return sendEmail('alert', record.requestId, {
    to: [hostsAddress],
    reply_to: record.email,
    subject: `New request for ${event.name.split(',')[0]}: ${record.name.replace(/\s+/g, ' ')}`,
    text: `${lines.join('\n')}\n\nThis is saved in the applications sheet. They’re expecting the next step from you on WhatsApp.`
  });
}

export default async function apply(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).end();
  if (!req.headers['content-type']?.startsWith('application/json')) return res.status(415).end();
  let body;
  try { body = req.body; } catch { return res.status(400).end(); }
  const record = readRequest(body);
  if (!record) return res.status(400).end();
  record.receivedAt = new Date().toISOString();

  await backUp(record);
  try {
    await saveApplication(record);
  } catch (error) {
    console.error('Request sheet save failed:', error.message);
    return res.status(503).end();
  }
  // An email that fails must never undo a saved request.
  const [receiptAccepted] = await Promise.all([sendReceipt(record), sendAlert(record)]);
  return res.status(201).json({ saved: true, receiptAccepted });
}
