import { FrameComposition, TemplatePalette } from '../types/template';

interface ExportPngOptions {
  artworkSrc: string;
  secondaryArtworks?: [string, string];
  frameComposition: FrameComposition;
  palette: TemplatePalette;
  customPhotoDataUrl?: string | null;
  overlaySvg: SVGSVGElement;
  filename: string;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

function drawZoomedRegion(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  yStartFrac = 0.54,
  ySpanFrac = 0.40
) {
  const sx = img.width * 0.19;
  const sw = img.width * 0.62;
  const sy = img.height * yStartFrac;
  const sh = img.height * ySpanFrac;

  const srcRatio = sw / sh;
  const dstRatio = dw / dh;
  let csx = sx;
  let csy = sy;
  let csw = sw;
  let csh = sh;

  if (srcRatio > dstRatio) {
    csw = sh * dstRatio;
    csx = sx + (sw - csw) / 2;
  } else {
    csh = sw / dstRatio;
    csy = sy + (sh - csh) / 2;
  }

  ctx.drawImage(img, csx, csy, csw, csh, dx, dy, dw, dh);
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  verticalBias = 0.5
) {
  const imgRatio = img.width / img.height;
  const boxRatio = dw / dh;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;

  if (imgRatio > boxRatio) {
    sw = img.height * boxRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / boxRatio;
    sy = (img.height - sh) * verticalBias;
  }

  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

export async function exportInvitationToPng({
  artworkSrc,
  secondaryArtworks,
  frameComposition,
  palette,
  customPhotoDataUrl,
  overlaySvg,
  filename,
}: ExportPngOptions): Promise<void> {
  const width = 1080;
  const height = 1920;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  ctx.fillStyle = palette.surfaceBg;
  ctx.fillRect(0, 0, width, height);

  if (frameComposition === 'full-bleed') {
    const bgImg = await loadImage(artworkSrc);
    drawCoverImage(ctx, bgImg, 0, 0, width, height, 0.5);
  } else if (frameComposition === 'collage-triptych') {
    const [img1, img2, img3] = await Promise.all([
      loadImage(artworkSrc),
      loadImage(secondaryArtworks?.[0] ?? artworkSrc),
      loadImage(secondaryArtworks?.[1] ?? artworkSrc),
    ]);

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(88, 568, 500, 1020, 16);
    ctx.clip();
    drawZoomedRegion(ctx, img1, 88, 568, 500, 1020, 0.50, 0.44);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(616, 568, 376, 496, 16);
    ctx.clip();
    drawZoomedRegion(ctx, img2, 616, 568, 376, 496, 0.08, 0.36);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(616, 1092, 376, 496, 16);
    ctx.clip();
    drawZoomedRegion(ctx, img3, 616, 1092, 376, 496, 0.54, 0.40);
    ctx.restore();
  } else if (frameComposition === 'triple-circle-ribbon') {
    const [img1, img2, img3] = await Promise.all([
      loadImage(artworkSrc),
      loadImage(secondaryArtworks?.[0] ?? artworkSrc),
      loadImage(secondaryArtworks?.[1] ?? artworkSrc),
    ]);

    // Horizontal ribbon band behind the three medallions
    ctx.fillStyle = palette.borderSecondary;
    ctx.fillRect(0, 396, width, 248);

    // Left circle medallion
    ctx.save();
    ctx.beginPath();
    ctx.arc(240, 520, 128, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    drawZoomedRegion(ctx, img2, 112, 392, 256, 256, 0.14, 0.44);
    ctx.restore();

    // Right circle medallion
    ctx.save();
    ctx.beginPath();
    ctx.arc(840, 520, 128, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    drawZoomedRegion(ctx, img3, 712, 392, 256, 256, 0.50, 0.44);
    ctx.restore();

    // Center raised hero medallion
    ctx.save();
    ctx.beginPath();
    ctx.arc(540, 520, 168, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    drawZoomedRegion(ctx, img1, 372, 352, 336, 336, 0.46, 0.44);
    ctx.restore();
  } else if (frameComposition === 'half-split-bleed') {
    const bgImg = await loadImage(artworkSrc);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, 920);
    ctx.clip();
    drawCoverImage(ctx, bgImg, 0, 0, width, 920, 0.35);
    ctx.restore();
  } else if (frameComposition === 'wreath-ring-window') {
    const bgImg = await loadImage(artworkSrc);
    ctx.save();
    ctx.beginPath();
    ctx.arc(540, 620, 260, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    drawZoomedRegion(ctx, bgImg, 280, 360, 520, 520, 0.42, 0.46);
    ctx.restore();
  } else if (frameComposition === 'medallion-circle') {
    const bgImg = await loadImage(artworkSrc);
    ctx.save();
    ctx.beginPath();
    ctx.arc(540, 1430, 310, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    drawZoomedRegion(ctx, bgImg, 230, 1120, 620, 620);
    ctx.restore();
  } else if (frameComposition === 'cameo-arch') {
    const bgImg = await loadImage(artworkSrc);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(190, 1790);
    ctx.lineTo(190, 1340);
    ctx.quadraticCurveTo(190, 1120, 540, 1080);
    ctx.quadraticCurveTo(890, 1120, 890, 1340);
    ctx.lineTo(890, 1790);
    ctx.closePath();
    ctx.clip();
    drawZoomedRegion(ctx, bgImg, 190, 1080, 700, 710);
    ctx.restore();
  } else if (frameComposition === 'split-duotone') {
    const bgImg = await loadImage(artworkSrc);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 1040, 1080, 880);
    ctx.clip();
    drawZoomedRegion(ctx, bgImg, 0, 1040, 1080, 880);
    ctx.restore();
  } else if (frameComposition === 'polaroid-keepsake') {
    const bgImg = await loadImage(artworkSrc);
    ctx.save();
    ctx.translate(540, 1410);
    ctx.rotate(-0.035);
    ctx.beginPath();
    ctx.rect(-320, -280, 640, 560);
    ctx.clip();
    drawZoomedRegion(ctx, bgImg, -320, -280, 640, 560);
    ctx.restore();
  }

  if (customPhotoDataUrl) {
    try {
      const photoImg = await loadImage(customPhotoDataUrl);
      const photoCanvas = document.createElement('canvas');
      photoCanvas.width = 760;
      photoCanvas.height = 760;
      const pCtx = photoCanvas.getContext('2d');
      if (pCtx) {
        drawCoverImage(pCtx, photoImg, 0, 0, 760, 760, 0.25);
        pCtx.globalCompositeOperation = 'destination-in';
        const grad = pCtx.createRadialGradient(380, 390, 130, 380, 390, 375);
        grad.addColorStop(0, 'rgba(0,0,0,1)');
        grad.addColorStop(0.7, 'rgba(0,0,0,0.92)');
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        pCtx.fillStyle = grad;
        pCtx.fillRect(0, 0, 760, 760);

        ctx.drawImage(photoCanvas, (width - 760) / 2, height - 810);
      }
    } catch {
      // Ignore photo error
    }
  }

  const clone = overlaySvg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('width', String(width));
  clone.setAttribute('height', String(height));
  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(clone);
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);

  try {
    const overlayImg = await loadImage(svgUrl);
    ctx.drawImage(overlayImg, 0, 0, width, height);
  } finally {
    URL.revokeObjectURL(svgUrl);
  }

  const pngUrl = canvas.toDataURL('image/png', 1.0);
  const link = document.createElement('a');
  link.href = pngUrl;
  link.download = filename.endsWith('.png') ? filename : `${filename}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
