export const ASCII_CHARS = '@%#*+=-:. ';

export function getAverageRGB(imageData: Uint8ClampedArray, x: number, y: number, width: number, blockSize: number): number {
  let r = 0, g = 0, b = 0, count = 0;
  for (let dy = 0; dy < blockSize; dy++) {
    for (let dx = 0; dx < blockSize; dx++) {
      const px = x + dx;
      const py = y + dy;
      if (px < width && py < imageData.length / (width * 4)) {
        const index = (py * width + px) * 4;
        r += imageData[index];
        g += imageData[index + 1];
        b += imageData[index + 2];
        count++;
      }
    }
  }
  return count > 0 ? (r + g + b) / (3 * count) : 0;
}

export function brightnessToChar(brightness: number): string {
  const index = Math.floor((brightness / 255) * (ASCII_CHARS.length - 1));
  return ASCII_CHARS[ASCII_CHARS.length - 1 - index];
}

export function imageToASCII(canvas: HTMLCanvasElement, width: number): string {
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const pixels = imageData.data;
  let ascii = '';
  const blockSize = Math.max(1, Math.floor(canvas.width / width));
  for (let y = 0; y < canvas.height; y += blockSize) {
    for (let x = 0; x < canvas.width; x += blockSize) {
      const brightness = getAverageRGB(pixels, x, y, canvas.width, blockSize);
      ascii += brightnessToChar(brightness);
    }
    ascii += '\n';
  }
  return ascii;
}

export function imageToDots(canvas: HTMLCanvasElement, dotSize: number): string {
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  const outputCanvas = document.createElement('canvas');
  outputCanvas.width = canvas.width;
  outputCanvas.height = canvas.height;
  const outCtx = outputCanvas.getContext('2d');
  if (!outCtx) return '';
  outCtx.fillStyle = 'white';
  outCtx.fillRect(0, 0, outputCanvas.width, outputCanvas.height);
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const pixels = imageData.data;
  for (let y = 0; y < canvas.height; y += dotSize) {
    for (let x = 0; x < canvas.width; x += dotSize) {
      const index = (y * canvas.width + x) * 4;
      const r = pixels[index];
      const g = pixels[index + 1];
      const b = pixels[index + 2];
      const brightness = (r + g + b) / 3;
      const radius = ((255 - brightness) / 255) * (dotSize / 2);
      if (radius > 0.5) {
        outCtx.fillStyle = `rgb(${r}, ${g}, ${b})`;
        outCtx.beginPath();
        outCtx.arc(x + dotSize / 2, y + dotSize / 2, radius, 0, Math.PI * 2);
        outCtx.fill();
      }
    }
  }

  return outputCanvas.toDataURL('image/png');
}
