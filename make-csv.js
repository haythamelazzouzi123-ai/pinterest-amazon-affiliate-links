// Makes the Pinterest bulk upload file: 100 pins, 4 a day for 25 days.
// node make-csv.js <real Amazon tracking ID> <first day, YYYY-MM-DD> [Amazon store, default com]
const fs = require('fs'), path = require('path');
const [tag, start, store = 'com'] = process.argv.slice(2);
if (!/^[a-z0-9_-]+-\d{2}$/i.test(tag || '') || !/^\d{4}-\d{2}-\d{2}$/.test(start || '') || isNaN(Date.parse(start))) {
  console.error('Usage: node make-csv.js <tracking ID> <YYYY-MM-DD> [store]'); process.exit(1);
}
const PINS = new Function(fs.readFileSync(path.join(__dirname, 'pins.js'), 'utf8') + ';return PINS')();
const RAW = 'https://raw.githubusercontent.com/haythamelazzouzi123-ai/pinterest-amazon-affiliate-links/main/pins/';
const HOURS = [13, 16, 19, 22]; // UTC
const q = v => '"' + String(v).replace(/"/g, '""') + '"';
// Take one pin from each topic in turn, so every day is mixed.
const order = PINS.map((p, i) => ({ ...p, i })).sort((a, b) => a.i % 20 - b.i % 20 || a.i - b.i);
const rows = order.map((p, n) => {
  const d = new Date(Date.parse(start) + Math.floor(n / 4) * 864e5 + HOURS[n % 4] * 36e5);
  return [p.title, RAW + `pin-${String(p.i + 1).padStart(3, '0')}.png`, p.topic, '',
    p.desc + ' #ad This is an affiliate link. I earn a commission if you buy.',
    `https://www.amazon.${store}/s?k=${encodeURIComponent(p.q).replace(/%20/g, '+')}&tag=${tag}`,
    d.toISOString().slice(0, 19), p.q];
});
const head = ['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords'];
process.stdout.write([head, ...rows].map(r => r.map(q).join(',')).join('\r\n') + '\r\n');
