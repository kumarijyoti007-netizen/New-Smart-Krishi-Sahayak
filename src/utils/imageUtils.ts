export interface CompressedImage {
  base64: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  previewDataUrl: string;
  thumbnailDataUrl: string;
  width: number;
  height: number;
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not read the selected image file.'));
    img.src = src;
  });
}

function renderScaledJpeg(img: HTMLImageElement, maxDim: number, quality: number): {
  dataUrl: string;
  width: number;
  height: number;
} {
  const ratio = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
  const width = Math.max(1, Math.round((img.naturalWidth || 800) * ratio));
  const height = Math.max(1, Math.round((img.naturalHeight || 600) * ratio));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Image processing canvas unavailable.');
  }
  ctx.drawImage(img, 0, 0, width, height);
  const dataUrl = canvas.toDataURL('image/jpeg', quality);
  return { dataUrl, width, height };
}

export async function processImageFile(file: File): Promise<CompressedImage> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please select a valid image file (JPEG, PNG, or WebP).');
  }
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadImageElement(objectUrl);
    const main = renderScaledJpeg(img, 1280, 0.85);
    const thumb = renderScaledJpeg(img, 240, 0.72);
    const base64 = main.dataUrl.replace(/^data:image\/jpeg;base64,/, '');
    return {
      base64,
      mimeType: 'image/jpeg',
      previewDataUrl: main.dataUrl,
      thumbnailDataUrl: thumb.dataUrl,
      width: main.width,
      height: main.height,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function processImageFromUrl(url: string): Promise<CompressedImage> {
  const img = await loadImageElement(url);
  const main = renderScaledJpeg(img, 1280, 0.85);
  const thumb = renderScaledJpeg(img, 240, 0.72);
  const base64 = main.dataUrl.replace(/^data:image\/jpeg;base64,/, '');
  return {
    base64,
    mimeType: 'image/jpeg',
    previewDataUrl: main.dataUrl,
    thumbnailDataUrl: thumb.dataUrl,
    width: main.width,
    height: main.height,
  };
}
