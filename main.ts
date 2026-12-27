// JSONL object filter: only lines that parse as a JSON object pass,
// byte-identical to the input. Everything else is dropped.
import { readFileSync } from 'node:fs';

const buf = readFileSync(process.argv[2]);
const decoder = new TextDecoder('utf-8', { fatal: true });
const out: Buffer[] = [];
let start = 0;
for (let i = 0; i <= buf.length; i++) {
  if (i !== buf.length && buf[i] !== 10) continue;
  if (i === buf.length && start === i) break;
  const line = buf.subarray(start, i);
  start = i + 1;
  let v: unknown;
  try {
    v = JSON.parse(decoder.decode(line));
  } catch {
    continue;
  }
  const isObject = v !== null && typeof v === 'object' && !Array.isArray(v);
  if (isObject) out.push(line, Buffer.from('\n'));
}
process.stdout.write(Buffer.concat(out));
