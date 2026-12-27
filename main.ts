import { readFileSync } from 'node:fs';

const data: Buffer = readFileSync(process.argv[2]);
const decoder = new TextDecoder('utf-8', { fatal: true });

function emitObjectLine(line: Buffer): void {
  let value: unknown;
  try {
    value = JSON.parse(decoder.decode(line));
  } catch {
    return;
  }
  if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
    process.stdout.write(Buffer.concat([line, Buffer.from('\n')]));
  }
}

let lineStart = 0;
for (let i = 0; i < data.length; i++) {
  if (data[i] === 10) {
    emitObjectLine(data.subarray(lineStart, i));
    lineStart = i + 1;
  }
}
if (lineStart < data.length) {
  emitObjectLine(data.subarray(lineStart));
}
