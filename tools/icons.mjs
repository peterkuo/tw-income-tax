// Taiwan 2026 Income Tax & Dividend Optimizer emblem icon generator (180, 192, 512 PNG)
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}
function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const nx = (x + 0.5) / n - 0.5;
      const ny = (y + 0.5) / n - 0.5;
      const inCard = Math.abs(nx) <= 0.34 && Math.abs(ny) <= 0.34;
      const inInner = Math.abs(nx) <= 0.29 && Math.abs(ny) <= 0.29;
      const bar1 = nx >= -0.20 && nx <= 0.20 && ny >= -0.17 && ny <= -0.10;
      const bar2 = nx >= -0.20 && nx <= 0.08 && ny >= -0.02 && ny <= 0.05;
      const bar3 = nx >= -0.20 && nx <= 0.20 && ny >= 0.13 && ny <= 0.20;
      let color = 0x0f766e; // WCAG-AA deep teal background
      if (inCard && !inInner) color = 0xf0fdfa; // crisp light teal border frame
      else if (bar1 || bar2 || bar3) color = 0xffffff; // clean ledger bars
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
