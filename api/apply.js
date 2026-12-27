import { put } from '@vercel/blob';
import { saveApplication } from '../lib/applications-sheet.js';
export default async function apply(req, res) {
  res.setHeader('Cache-Control','no-store');
  if (req.method !== 'POST') return res.status(405).end();
  if (!req.headers['content-type']?.startsWith('application/json')) return res.status(415).end();
  const data = req.body || {};
  const record = {};
  const limits = {name:150,email:254,phone:30,work:250,city:30,other:120,goal:3000,project:3000,preference:10,source:40,src:50,room:10};
  for (const [key, limit] of Object.entries(limits)) {
    const value = data[key] ?? '';
    if (typeof value !== 'string' || value.length > limit) return res.status(400).end();
    record[key] = value.trim();
  }
  const required = ['name','email','work','goal'];
  if (required.some(key => !record[key]) || !/^\S+@[^\s@]+\.[^\s@]+$/.test(record.email)
    || !/^\+[1-9]\d{7,14}$/.test(record.phone.replace(/[ ()-]/g,''))
    || !['shared','private'].includes(record.preference)
    || !['Delhi','Noida','Ghaziabad','Gurugram','Faridabad','Other'].includes(record.city)
    || (record.city === 'Other' && !record.other)
    || !['','Instagram','WhatsApp','LinkedIn','Friend or colleague','Vasishta','Seema','Other'].includes(record.source)
    || data.consent !== 'on' || !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(data.requestId)) return res.status(400).end();
  record.consent = true;
  record.receivedAt = new Date().toISOString();
  try {
    await put('applications/'+data.requestId+'.json',JSON.stringify(record),{access:'private',contentType:'application/json',addRandomSuffix:false,allowOverwrite:false});
  } catch (error) {
    if (error.name !== 'BlobAlreadyExistsError') console.error('Application backup failed');
  }
  try {
    await saveApplication(record, data.requestId);
  } catch (error) {
    console.error('Application sheet save failed:', error.message);
    return res.status(503).end();
  }
  // A receipt failure must never undo a saved application.
  let receiptAccepted = false;
  if (process.env.RESEND_API_KEY && process.env.RETREAT_FROM_EMAIL) {
    try {
      const result = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        signal: AbortSignal.timeout(5000),
        headers: {
          Authorization: 'Bearer ' + process.env.RESEND_API_KEY,
          'Content-Type': 'application/json',
          'Idempotency-Key': 'application-receipt/' + data.requestId
        },
        body: JSON.stringify({
          from: process.env.RETREAT_FROM_EMAIL,
          to: [record.email],
          subject: 'Your Beyond the Hustle request made it to us!',
          text: "Hey there,\n\nYour application made it to us! We’re looking forward to reading what you’ve been working on and what you’d love to bring to the table.\n\nPicture this: ten people by the Ganga, a fresh pot of tea, and enough time to ask, “Wait, how did you get into that?” That’s the weekend we’re putting together in Rishikesh on 20–21 February 2027.\n\nWe’ll review your request. If you’re selected, we’ll send your payment QR by email and WhatsApp within 24 hours. Once we receive your payment, we’ll confirm your spot.\n\nWarmly,\nSeema and Vasishta"
        })
      });
      receiptAccepted = result.ok;
      if (!result.ok) console.error('Receipt provider returned', result.status);
    } catch {
      console.error('Receipt delivery request failed');
    }
  }
  return res.status(201).json({ saved: true, receiptAccepted });
};
