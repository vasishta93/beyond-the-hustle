import crypto from 'node:crypto';
import { events } from './events.js';

const SPREADSHEET_ID = '1M6pxT08lldMXd0el1Es9yIBK8PTq6_PbONpT1Yg3tbU';
const SHEET_ID = Number(process.env.RETREAT_SHEET_TAB_ID || 1116292742);
const API = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}`;

async function accessToken() {
  const account = JSON.parse(process.env.RETREAT_GOOGLE_SERVICE_ACCOUNT || '{}');
  if (!account.client_email || !account.private_key) throw new Error('Sheet credentials missing');
  const now = Math.floor(Date.now() / 1000);
  const encode = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url');
  const unsigned = `${encode({alg:'RS256',typ:'JWT'})}.${encode({iss:account.client_email,scope:'https://www.googleapis.com/auth/spreadsheets',aud:'https://oauth2.googleapis.com/token',iat:now,exp:now+3600})}`;
  const assertion = `${unsigned}.${crypto.sign('RSA-SHA256',Buffer.from(unsigned),account.private_key).toString('base64url')}`;
  const response = await fetch('https://oauth2.googleapis.com/token', {method:'POST', signal:AbortSignal.timeout(10000), headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion})});
  if (!response.ok) throw new Error(`Google token request failed (${response.status})`);
  return (await response.json()).access_token;
}

async function saveApplication(record) {
  const { requestId } = record;
  const token = await accessToken();
  // One atomic batch claims a deterministic ID and appends the row. A retry
  // can therefore distinguish a saved submission from a failed request.
  const metadataId = (crypto.createHash('sha256').update(`website:${requestId}`).digest().readUInt32BE(0) & 0x7fffffff) || 1;
  const headers = {Authorization:`Bearer ${token}`, 'Content-Type':'application/json'};
  const date = new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'}).format(new Date(record.receivedAt));
  // Columns A to R. P is the hosts' own follow-up status, so it stays empty.
  const values = ['', 'Website', requestId, date, record.name, record.email, record.phone, '', record.work, record.city, record.goal, record.project, record.room, record.heard, 'Yes', '', events[record.event].name, record.diet];
  const body = {requests:[
    {createDeveloperMetadata:{developerMetadata:{metadataId,metadataKey:'websiteApplication',metadataValue:requestId,visibility:'DOCUMENT',location:{sheetId:SHEET_ID}}}},
    {appendCells:{sheetId:SHEET_ID,rows:[{values:values.map(value => ({userEnteredValue:{stringValue:String(value || '')},userEnteredFormat:{textFormat:{fontFamily:'Helvetica Neue',fontSize:11}}}))}],fields:'userEnteredValue,userEnteredFormat'}}
  ]};
  const response = await fetch(`${API}:batchUpdate`,{method:'POST',headers,body:JSON.stringify(body),signal:AbortSignal.timeout(15000)});
  if (response.ok) return;
  // A duplicate ID is only success if its stored submission ID matches.
  const existing = await fetch(`${API}/developerMetadata/${metadataId}`,{headers,signal:AbortSignal.timeout(10000)});
  if (existing.ok) {
    const metadata = await existing.json();
    if (metadata.metadataKey === 'websiteApplication' && metadata.metadataValue === requestId) return;
  }
  throw new Error(`Sheet save failed (${response.status})`);
}

export { saveApplication };
