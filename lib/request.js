import { events } from './events.js';

const limits = { event: 40, name: 150, email: 254, phone: 30, work: 250, city: 100, room: 10, diet: 500, goal: 3000, project: 3000, heard: 40, src: 50 };
const heard = ['', 'Instagram', 'WhatsApp', 'LinkedIn', 'Friend or colleague', 'Vasishta', 'Seema', 'Other'];
const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/;

// Indian mobile numbers may be typed without +91. Anything else needs its country code.
export function readPhone(value) {
  const digits = value.replace(/[ ()-]/g, '');
  const indian = digits.match(/^(?:0|91)?([6-9]\d{9})$/);
  if (indian) return `+91${indian[1]}`;
  return /^\+[1-9]\d{7,14}$/.test(digits) ? digits : null;
}

// Returns a clean record, or null if anything is missing or not what the form sends.
export function readRequest(data) {
  if (!data || typeof data !== 'object' || data.website) return null;
  const record = {};
  for (const [key, limit] of Object.entries(limits)) {
    const value = data[key] ?? '';
    if (typeof value !== 'string' || value.length > limit) return null;
    record[key] = value.trim();
  }
  if (!Object.hasOwn(events, record.event)) return null;
  const event = events[record.event];
  record.phone = readPhone(record.phone);
  if (['name', 'work', 'city', 'goal', 'phone'].some(key => !record[key])) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record.email)) return null;
  if (event.rooms ? !['shared', 'private'].includes(record.room) : record.room) return null;
  if (!heard.includes(record.heard) || data.consent !== 'Yes') return null;
  if (typeof data.requestId !== 'string' || !uuid.test(data.requestId)) return null;
  return { ...record, requestId: data.requestId, consent: true };
}
