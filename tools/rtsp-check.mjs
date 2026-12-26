#!/usr/bin/env node
// Checks whether an IP camera or recorder answers over RTSP and which stream path works.
// No dependencies, Node.js 18+. The password is read from the RTSP_PASS variable, so it does not stay in the command history.
//   RTSP_USER=admin RTSP_PASS=... node rtsp-check.mjs 192.168.1.64
//   RTSP_USER=admin RTSP_PASS=... node rtsp-check.mjs 192.168.1.64:554 /Streaming/Channels/101
import net from 'node:net';
import crypto from 'node:crypto';

const PATHS = [
  ['Hikvision, HiLook, Annke', '/Streaming/Channels/101'],
  ['Dahua, Amcrest, Imou', '/cam/realmonitor?channel=1&subtype=0'],
  ['Reolink', '/h264Preview_01_main'],
  ['Axis', '/axis-media/media.amp'],
  ['Uniview', '/media/video1'],
  ['TP-Link Tapo and VIGI', '/stream1'],
  ['Other brands', '/'],
];
const [target, only] = process.argv.slice(2), user = process.env.RTSP_USER || 'admin', pass = process.env.RTSP_PASS || '';
if (!target) { console.log('Usage: RTSP_USER=admin RTSP_PASS=... node rtsp-check.mjs HOST[:PORT] [PATH]'); process.exit(2); }
const [host, port = '554'] = target.split(':'), md5 = (s) => crypto.createHash('md5').update(s).digest('hex');

/** One RTSP request. Resolves to { status, head } or { error }. */
const ask = (url, auth) => new Promise((done) => {
  const s = net.connect({ host, port: +port }); let head = '';
  const end = (r) => { s.destroy(); done(r); };
  s.setTimeout(5000, () => end({ error: 'no answer in 5 seconds' }));
  s.on('error', (e) => end({ error: e.code === 'ECONNREFUSED' ? 'the port is closed' : e.code || e.message }));
  s.on('connect', () => s.write(`DESCRIBE ${url} RTSP/1.0\r\nCSeq: 1\r\nAccept: application/sdp\r\nUser-Agent: rtsp-check\r\n${auth ? `Authorization: ${auth}\r\n` : ''}\r\n`));
  s.on('data', (d) => { head += d; if (head.includes('\r\n\r\n')) end({ status: +(/^RTSP\/1\.\d (\d+)/.exec(head)?.[1] || 0), head }); });
  s.on('close', () => done({ error: 'the camera closed the connection' }));
});
/** Answers the camera’s login request, Digest or Basic. */
function login(url, head) {
  const lines = head.split('\r\n').filter((l) => /^www-authenticate:/i.test(l)), dig = lines.find((l) => /digest/i.test(l));
  if (!dig) return 'Basic ' + Buffer.from(`${user}:${pass}`).toString('base64');
  const get = (k) => new RegExp(`${k}="?([^",]+)"?`, 'i').exec(dig)?.[1] || '', realm = get('realm'), nonce = get('nonce');
  return `Digest username="${user}", realm="${realm}", nonce="${nonce}", uri="${url}", response="${md5(`${md5(`${user}:${realm}:${pass}`)}:${nonce}:${md5(`DESCRIBE:${url}`)}`)}"`;
}

let found = 0;
for (const [brand, path] of only ? [['Your path', only]] : PATHS) {
  const url = `rtsp://${host}:${port}${path}`; let r = await ask(url);
  if (r.error) { console.log(`${host}:${port}: ${r.error}. Check the address, the port and that RTSP is turned on.`); process.exit(1); }
  if (r.status === 401) r = await ask(url, login(url, r.head));
  if (r.status === 401) { console.log('The camera answers, but the username or password is wrong. Stopping, so the camera does not lock you out.'); process.exit(1); }
  const codec = /a=rtpmap:\d+ (H26[45])/i.exec(r.head || '')?.[1]; if (r.status === 200) found++;
  console.log(`${r.status === 200 ? 'WORKS' : 'no   '}  ${brand}: ${path}${codec ? `  (${codec.toUpperCase()})` : ''}`);
}
console.log(found ? 'The camera is ready to be connected.' : 'The camera answers, but none of these paths fits. Look for “RTSP URL” in its manual.');
process.exit(found ? 0 : 1);
