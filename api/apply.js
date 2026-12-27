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
    if (error.name !== 'BlobAlreadyExistsError') console.error('Request backup failed:', error.name);
  }
}

async function sendReceipt(record) {
  if (!process.env.RESEND_API_KEY || !process.env.RETREAT_FROM_EMAIL) return false;
  try {
    const reply = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(5000),
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json', 'Idempotency-Key': `application-receipt/${record.requestId}` },
      body: JSON.stringify({
        from: process.env.RETREAT_FROM_EMAIL,
        to: [record.email],
        subject: 'We’ve got your request',
        text: `Hi there,\n\n${events[record.event].receipt}\n\nIf you have a question, message Seema on WhatsApp: https://wa.me/918826134311\n\nWarmly,\nSeema and Vasishta\nBeyond the Hustle`
      })
    });
    if (!reply.ok) console.error('Receipt provider returned', reply.status);
    return reply.ok;
  } catch {
    console.error('Receipt delivery request failed');
    return false;
  }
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
  // A receipt that fails must never undo a saved request.
  const receiptAccepted = await sendReceipt(record);
  return res.status(201).json({ saved: true, receiptAccepted });
}
