import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { beforeEach, test } from 'node:test';
import apply from '../api/apply.js';
import { events } from '../lib/events.js';
import { readPhone } from '../lib/request.js';

// Google and the email service are faked. No test can reach a real sheet or inbox.
const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } });
let rows, claimed, emails, sheetUp, emailUp;
beforeEach(() => {
  rows = []; claimed = new Map(); emails = []; sheetUp = true; emailUp = true;
  delete process.env.BLOB_READ_WRITE_TOKEN;
  process.env.RETREAT_GOOGLE_SERVICE_ACCOUNT = JSON.stringify({ client_email: 'test@example.com', private_key: privateKey });
  process.env.RESEND_API_KEY = 'test';
  process.env.RETREAT_FROM_EMAIL = 'test@example.com';
});
console.error = console.log = () => {};
globalThis.fetch = async (url, options = {}) => {
  url = String(url);
  if (url.includes('oauth2.googleapis.com')) return Response.json({ access_token: 'test' });
  if (url.includes('api.resend.com')) { emails.push(JSON.parse(options.body)); return new Response('{}', { status: emailUp ? 200 : 500 }); }
  if (url.endsWith(':batchUpdate')) {
    if (!sheetUp) return new Response('', { status: 500 });
    const [claim, append] = JSON.parse(options.body).requests;
    const meta = claim.createDeveloperMetadata.developerMetadata;
    if (claimed.has(meta.metadataId)) return new Response('', { status: 400 });
    claimed.set(meta.metadataId, meta);
    rows.push(append.appendCells.rows[0].values.map(v => v.userEnteredValue.stringValue));
    return Response.json({});
  }
  if (url.includes('/developerMetadata/')) {
    const meta = claimed.get(Number(url.split('/').pop()));
    return meta ? Response.json(meta) : new Response('', { status: 404 });
  }
  throw new Error(`Unexpected request: ${url}`);
};

const ganga = () => ({ event: 'by-the-ganga', name: 'Test Person', email: 't@example.com', phone: '98765 43210', work: 'Designer', city: 'Delhi', room: 'shared', diet: 'No nuts', goal: 'Meet people', project: '', heard: 'Seema', consent: 'Yes', website: '', src: 'event-hero', requestId: crypto.randomUUID() });
const day = () => { const { room, diet, ...rest } = ganga(); return { ...rest, event: 'pause-play' }; };
const post = async (body, extra = {}) => {
  const out = {};
  const res = { setHeader() {}, status(code) { out.status = code; return this; }, json(data) { out.data = data; return this; }, end() { return this; } };
  await apply({ method: 'POST', headers: { 'content-type': 'application/json' }, body, ...extra }, res);
  return out;
};

test('saves a retreat request in the sheet’s column order', async () => {
  const body = ganga();
  assert.deepEqual(await post(body), { status: 201, data: { saved: true, receiptAccepted: true } });
  const [row] = rows;
  assert.equal(row.length, 18);
  assert.deepEqual([row[1], row[2], row[4], row[5], row[6]], ['Website', body.requestId, 'Test Person', 't@example.com', '+919876543210']);
  assert.deepEqual(row.slice(8), ['Designer', 'Delhi', 'Meet people', '', 'shared', 'Seema', 'Yes', '', 'By the Ganga, 20–21 February 2027', 'No nuts']);
});

test('each experience gets its own receipt', async () => {
  await post(day()); await post(ganga());
  emails = emails.filter(e => e.to[0] === 't@example.com');
  assert.equal(rows[0][16], 'Pause & Play, 16 January 2027');
  assert.match(emails[0].text, /Pause & Play on Saturday 16 January in New Delhi/);
  assert.doesNotMatch(emails[0].text, /Ganga|Rishikesh|QR/);
  assert.match(emails[1].text, /By the Ganga on 20–21 February in Rishikesh/);
  for (const email of emails) assert.match(email.text, /WhatsApp you the payment details/);
  for (const email of emails) assert.equal(email.reply_to, 'hello@vasishtachary.com');
});

test('trying again never adds a second row', async () => {
  const body = ganga();
  sheetUp = false;
  assert.equal((await post(body)).status, 503);
  assert.equal(emails.length, 0);
  sheetUp = true;
  assert.equal((await post(body)).status, 201);
  assert.equal((await post(body)).status, 201);
  assert.equal(rows.length, 1);
});

test('tells the hosts about each saved request, and only saved ones', async () => {
  const body = { ...ganga(), name: 'Test\nPerson' };
  sheetUp = false;
  await post(body);
  assert.equal(emails.length, 0);
  sheetUp = true;
  assert.equal((await post(body)).data.receiptAccepted, true);
  assert.equal(emails.length, 2);
  const alert = emails.find(e => e.to[0] === 'hello@vasishtachary.com');
  assert.equal(alert.subject, 'New request for By the Ganga: Test Person');
  assert.equal(alert.reply_to, 't@example.com');
  assert.match(alert.text, /https:\/\/wa\.me\/919876543210\n/);
  assert.match(alert.text, /Room: shared\nDietary needs: No nuts/);
  assert.equal(emails.find(e => e !== alert).to[0], 't@example.com');
});

test('a failed receipt still counts as saved', async () => {
  emailUp = false;
  assert.deepEqual(await post(day()), { status: 201, data: { saved: true, receiptAccepted: false } });
});

test('rejects anything the form would not send', async () => {
  const bad = [null, 'text', { ...ganga(), event: 'other' }, { ...ganga(), event: 'constructor' }, { ...ganga(), room: '' }, { ...day(), room: 'shared' }, { ...ganga(), email: 'nope' }, { ...ganga(), phone: '12345' }, { ...ganga(), name: '  ' }, { ...ganga(), goal: 'x'.repeat(3001) }, { ...ganga(), consent: '' }, { ...ganga(), website: 'spam' }, { ...ganga(), requestId: 'x' }, { ...ganga(), name: { a: 1 } }];
  for (const body of bad) assert.equal((await post(body)).status, 400, JSON.stringify(body)?.slice(0, 80));
  assert.equal((await post(ganga(), { method: 'GET' })).status, 405);
  assert.equal((await post(ganga(), { headers: {} })).status, 415);
  assert.equal(rows.length + emails.length, 0);
});

test('the page and the server agree on experiences and phone numbers', async () => {
  const page = await readFile(new URL('../request.html', import.meta.url), 'utf8');
  assert.deepEqual([...page.matchAll(/name="event" value="([^"]+)"/g)].map(m => m[1]).sort(), Object.keys(events).sort());
  const pattern = new RegExp(`^(?:${page.match(/id="phone"[^>]*pattern="([^"]+)"/)[1]})$`, 'v');
  for (const n of ['9876543210', '098765 43210', '91 98765 43210', '+91 98765-43210', '+44 (20) 7946 0958', '+1 415 555 0100', '12345678', '1234567890', '+0123456789', '98765']) assert.equal(pattern.test(n), Boolean(readPhone(n)), n);
});

test('receipts use a first name, but never a link typed as one', async () => {
  await post({ ...day(), name: 'Asha Rao' });
  await post({ ...ganga(), name: 'www.example.com win now' });
  const [named, odd] = emails.filter(e => e.to[0] === 't@example.com');
  assert.equal(named.subject, 'Asha, we’ve got your Pause & Play request');
  assert.match(named.text, /^Hi Asha,/);
  assert.equal(odd.subject, 'We’ve got your By the Ganga request');
  assert.match(odd.text, /^Hi there,/);
  assert.doesNotMatch(odd.text, /example\.com/);
});
