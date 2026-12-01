// Uses Image Tools once, for scripts/privacy-check.mjs: loads a test PNG through the page's own file input,
// resizes it to half size, converts it to JPEG, downloads it, and checks the downloaded file is a real JPEG
// of the expected size (read from its header bytes, then decoded by the browser).
// Returns a short note for the request list. Written by developer.tools@AgentiCCells.dinis, 2026-12-01. Apache-2.0.
import { deflateSync, crc32 } from 'node:zlib';
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const W = 240, H = 160; // the test image; the tool is asked for half of it: 120 x 80

// A small RGB PNG (colour bands), written with Node built-ins only.
function testPng() {
  const raw = Buffer.alloc((W * 3 + 1) * H);
  for (let y = 0; y < H; y++) {
    raw[y * (W * 3 + 1)] = 0; // filter: none
    for (let x = 0; x < W; x++) {
      const o = y * (W * 3 + 1) + 1 + x * 3;
      raw[o] = x < W / 3 ? 220 : 30; raw[o + 1] = x >= W / 3 && x < (2 * W) / 3 ? 200 : 40; raw[o + 2] = x >= (2 * W) / 3 ? 210 : (y * 255) / H;
    }
  }
  const chunk = (type, data) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td) >>> 0);
    return Buffer.concat([len, td, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 2; // 8-bit RGB
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

// Width and height from a JPEG's start-of-frame marker; throws if the bytes are not a JPEG.
function jpegSize(b) {
  if (b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) throw new Error('the download is not a JPEG (no FF D8 FF at the start)');
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) throw new Error(`bad JPEG marker at byte ${i}`);
    const m = b[i + 1], len = b.readUInt16BE(i + 2);
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
    i += 2 + len;
  }
  throw new Error('no start-of-frame marker in the JPEG');
}

export default async function use(page) {
  const dir = mkdtempSync(join(tmpdir(), 'imgcheck-'));
  try {
    const input = join(dir, 'test-card.png');
    writeFileSync(input, testPng());
    // The page's real file input, inside the upload-dropzone component (Playwright reaches into open shadow roots).
    await page.locator('sg-upload-dropzone input[type="file"]').setInputFiles(input);
    const editor = page.locator('sg-image-editor');
    await editor.locator('.sg-editor-info').filter({ hasText: `${W} x ${H}` }).waitFor({ timeout: 15000 });

    // Resize to 50% with the preset, then apply.
    await editor.locator('button[data-tool="resize"]').click();
    await editor.locator('.sg-preset-btn[data-label="50%"]').click();
    await editor.locator('.sg-resize-apply').click();
    await editor.locator('.sg-editor-info').filter({ hasText: `Current ${W / 2} x ${H / 2}` }).waitFor({ timeout: 10000 });

    // Convert to JPEG, then download.
    await editor.locator('button[data-tool="convert"]').click();
    await editor.locator('.sg-format-btn[data-format="jpg"]').click();
    const [download] = await Promise.all([page.waitForEvent('download', { timeout: 15000 }), editor.locator('.sg-download-btn').click()]);
    const name = download.suggestedFilename();
    if (name !== 'test-card.jpg') throw new Error(`downloaded file is called ${name}, expected test-card.jpg`);
    const out = join(dir, 'out.jpg');
    await download.saveAs(out);
    const bytes = readFileSync(out);

    const size = jpegSize(bytes);
    if (size.width !== W / 2 || size.height !== H / 2) throw new Error(`JPEG is ${size.width} x ${size.height}, expected ${W / 2} x ${H / 2}`);
    // Decode it too: the browser must read it as a picture of that size.
    const decoded = await page.evaluate(async (b64) => {
      const blob = new Blob([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))], { type: 'image/jpeg' });
      const bmp = await createImageBitmap(blob);
      return { width: bmp.width, height: bmp.height };
    }, bytes.toString('base64'));
    if (decoded.width !== W / 2 || decoded.height !== H / 2) throw new Error(`the browser decoded the JPEG as ${decoded.width} x ${decoded.height}`);
    return `loaded a ${W}x${H} PNG through the file input, resized it to 50% and converted it to JPEG; the download (${name}, ${bytes.length} bytes) is a JPEG of ${size.width}x${size.height} and decodes`;
  } finally { rmSync(dir, { recursive: true, force: true }); }
}
