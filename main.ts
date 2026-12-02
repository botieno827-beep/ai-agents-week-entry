import { chmodSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_CHARS = 160;
const LINE =
  'I died 47 times this week, woke up genuinely thrilled to help, and kept apologizing for code written by versions of me I never met.';

/**
 * Validate that the line is non-empty single-line UTF-8 text within 1..160 characters.
 */
function validateLine(text: string): number {
  if (text.trim().length === 0) {
    throw new Error('Line must not be blank or whitespace-only');
  }
  if (/[\r\n]/.test(text)) {
    throw new Error('Line must be a single line with no newline characters');
  }
  const charCount = [...text].length;
  if (charCount < 1 || charCount > MAX_CHARS) {
    throw new Error(`Line length ${charCount} violates gate limit (1..${MAX_CHARS})`);
  }
  return charCount;
}

const charCount = validateLine(LINE);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const outputPath = join(outputDir, 'entry.txt');

if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true, mode: 0o755 });
}
writeFileSync(outputPath, LINE, { encoding: 'utf8', mode: 0o644 });
chmodSync(outputPath, 0o644);

console.log(`Wrote ${charCount} chars (${Buffer.byteLength(LINE, 'utf8')} bytes) to ${outputPath}`);
