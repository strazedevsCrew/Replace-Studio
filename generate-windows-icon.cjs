const { app, BrowserWindow, nativeImage } = require('electron');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const build = path.join(__dirname, 'build');
const sizes = [16, 20, 24, 32, 40, 48, 64, 128, 256];
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'replace-studio-icon-'));
app.setPath('userData', profile);

function makeDib(png, size) {
  // Bottom-up BGRA with an AND mask for older Windows icon readers.
  const pixels = nativeImage.createFromBuffer(png).toBitmap();
  const rowBytes = size * 4;
  const maskStride = Math.ceil(size / 32) * 4;
  const maskOffset = 40 + rowBytes * size;
  const dib = Buffer.alloc(maskOffset + maskStride * size);
  dib.writeUInt32LE(40, 0);
  dib.writeInt32LE(size, 4);
  dib.writeInt32LE(size * 2, 8);
  dib.writeUInt16LE(1, 12);
  dib.writeUInt16LE(32, 14);
  dib.writeUInt32LE(rowBytes * size, 20);

  for (let y = 0; y < size; y++) {
    const row = size - 1 - y;
    pixels.copy(dib, 40 + row * rowBytes, y * rowBytes, (y + 1) * rowBytes);
    for (let x = 0; x < size; x++) {
      if (pixels[y * rowBytes + x * 4 + 3] === 0) {
        dib[maskOffset + row * maskStride + (x >> 3)] |= 128 >> (x % 8);
      }
    }
  }
  return dib;
}

app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false, webPreferences: { sandbox: true } });
  await win.loadURL('data:text/html,<html lang="de"><title>Replace Studio</title></html>');
  // The transparent CS mark is also used by the title bar via build/icon.png.
  const source = fs.readFileSync(path.join(__dirname, 'CS-Schwarz.png')).toString('base64');
  const frames = await win.webContents.executeJavaScript(`(async () => {
    const logo = new Image();
    logo.src = 'data:image/png;base64,${source}';
    await logo.decode();
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    return ${JSON.stringify([...sizes, 1024])}.map(size => {
      canvas.width = canvas.height = size;
      context.imageSmoothingQuality = 'high';
      const scale = size / Math.max(logo.naturalWidth, logo.naturalHeight);
      const width = logo.naturalWidth * scale;
      const height = logo.naturalHeight * scale;
      context.drawImage(logo, (size - width) / 2, (size - height) / 2, width, height);
      return canvas.toDataURL('image/png').split(',')[1];
    });
  })()`);
  const png = Buffer.from(frames.pop(), 'base64');
  const entries = sizes.map((size, index) => makeDib(Buffer.from(frames[index], 'base64'), size));
  const directory = Buffer.alloc(6 + 16 * entries.length);
  directory.writeUInt16LE(1, 2);
  directory.writeUInt16LE(entries.length, 4);

  let offset = directory.length;
  entries.forEach((entry, index) => {
    const position = 6 + 16 * index;
    directory[position] = directory[position + 1] = sizes[index] % 256;
    directory.writeUInt16LE(1, position + 4);
    directory.writeUInt16LE(32, position + 6);
    directory.writeUInt32LE(entry.length, position + 8);
    directory.writeUInt32LE(offset, position + 12);
    offset += entry.length;
  });
  fs.writeFileSync(path.join(build, 'icon.png'), png);
  fs.writeFileSync(path.join(build, 'icon-windows.png'), png);
  fs.writeFileSync(path.join(build, 'icon-windows.ico'), Buffer.concat([directory, ...entries]));
  console.log('Generated Windows ICO:', sizes.join(', '));
  app.quit();
}).catch(error => {
  console.error(error);
  app.exit(1);
});
