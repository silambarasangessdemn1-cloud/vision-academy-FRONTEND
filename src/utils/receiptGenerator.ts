import {ACADEMY_INFO, formatINR} from '../data/academyData';
import {AdmissionReceipt} from '../types';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function generateReceiptPngBlob(
  receipt: AdmissionReceipt,
): Promise<{blob: Blob; dataUrl: string}> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback fonts
    }
  }

  const width = 1200;
  const height = 1480;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Unable to create receipt canvas.');
  }

  // White background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  // Top tri-color brand bar (Crimson -> Amber -> Sky)
  const topGrad = ctx.createLinearGradient(0, 0, width, 0);
  topGrad.addColorStop(0, '#D41922');
  topGrad.addColorStop(0.5, '#F59E0B');
  topGrad.addColorStop(1, '#0EA5E9');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, width, 16);

  // Soft tinted header banner
  const headerGrad = ctx.createLinearGradient(0, 16, width, 250);
  headerGrad.addColorStop(0, '#E0F2FE');
  headerGrad.addColorStop(0.55, '#F0F9FF');
  headerGrad.addColorStop(1, '#FEF3C7');
  ctx.fillStyle = headerGrad;
  ctx.fillRect(0, 16, width, 244);

  // Logo
  const logoImg = await loadImage(ACADEMY_INFO.logoPath);
  if (logoImg) {
    ctx.drawImage(logoImg, 64, 48, 180, 180);
  }

  // Academy Header Text
  ctx.fillStyle = '#141B29';
  ctx.font = '800 44px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.fillText('VISION ACADEMY', 274, 110);

  ctx.fillStyle = '#D41922';
  ctx.font = '700 22px "Manrope", system-ui, sans-serif';
  ctx.fillText('OFFICIAL ADMISSION & FEE RECEIPT', 274, 152);

  ctx.fillStyle = '#475569';
  ctx.font = '600 20px "Manrope", system-ui, sans-serif';
  ctx.fillText(
    `15 Years of Excellence  ·  NEET · JEE · KCET  ·  ${ACADEMY_INFO.locationDisplay}`,
    274,
    190,
  );

  // Paid Status Pill
  drawRoundedRect(ctx, 880, 74, 256, 56, 14);
  ctx.fillStyle = '#059669';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 20px "Manrope", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PAYMENT VERIFIED', 880 + 128, 109);
  ctx.textAlign = 'left';

  // Reference & Date Row
  drawRoundedRect(ctx, 64, 294, width - 128, 112, 18);
  ctx.fillStyle = '#F8FAFC';
  ctx.fill();
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#64748B';
  ctx.font = '600 18px "Manrope", system-ui, sans-serif';
  ctx.fillText('ADMISSION REFERENCE ID', 96, 334);
  ctx.fillText('PAYMENT DATE & TIME', 640, 334);

  ctx.fillStyle = '#D41922';
  ctx.font = '700 30px "IBM Plex Mono", monospace';
  ctx.fillText(receipt.admissionId, 96, 378);

  ctx.fillStyle = '#141B29';
  ctx.font = '600 24px "Manrope", system-ui, sans-serif';
  ctx.fillText(receipt.paidAt, 640, 378);

  // Section 1: Student & Parent Details
  ctx.fillStyle = '#141B29';
  ctx.font = '800 26px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.fillText('Student & Parent Information', 64, 466);

  drawRoundedRect(ctx, 64, 488, width - 128, 300, 18);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.stroke();

  const studentRows: Array<[string, string]> = [
    ['Student Name', receipt.studentName],
    ['Parent / Guardian', receipt.parentName],
    ['Parent Mobile', receipt.parentPhone],
    ['Email Address', receipt.email],
    ['Academic Stage', receipt.currentClass],
  ];

  studentRows.forEach(([label, val], idx) => {
    const y = 536 + idx * 54;
    if (idx > 0) {
      ctx.beginPath();
      ctx.moveTo(96, y - 34);
      ctx.lineTo(width - 96, y - 34);
      ctx.strokeStyle = '#F1F5F9';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    ctx.fillStyle = '#64748B';
    ctx.font = '600 20px "Manrope", system-ui, sans-serif';
    ctx.fillText(label, 96, y);

    ctx.fillStyle = '#141B29';
    ctx.font = '700 22px "Manrope", system-ui, sans-serif';
    ctx.fillText(val, 420, y, width - 516);
  });

  // Section 2: Course & Payment Details
  ctx.fillStyle = '#141B29';
  ctx.font = '800 26px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.fillText('Course & Cashfree Transaction Details', 64, 846);

  drawRoundedRect(ctx, 64, 868, width - 128, 430, 18);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.stroke();

  const balance = Math.max(0, receipt.totalCourseFee - receipt.amountPaid);
  const paymentRows: Array<[string, string, boolean?]> = [
    ['Course & Track', `${receipt.course} — ${receipt.program}`],
    ['Payment Plan', receipt.paymentType],
    ['Payment Gateway', `Cashfree Payments (${receipt.paymentMethod})`],
    ['Order ID', receipt.orderId],
    ['Transaction ID', receipt.transactionId],
    ['Total Course Fee', formatINR(receipt.totalCourseFee)],
    ['Balance Remaining', balance > 0 ? formatINR(balance) : '₹0 (Fully Paid)'],
    ['Amount Paid Now', formatINR(receipt.amountPaid), true],
  ];

  paymentRows.forEach(([label, val, highlight], idx) => {
    const y = 916 + idx * 50;
    if (idx > 0) {
      ctx.beginPath();
      ctx.moveTo(96, y - 32);
      ctx.lineTo(width - 96, y - 32);
      ctx.strokeStyle = highlight ? '#CBD5E1' : '#F1F5F9';
      ctx.lineWidth = highlight ? 2 : 1.5;
      ctx.stroke();
    }
    ctx.fillStyle = highlight ? '#141B29' : '#64748B';
    ctx.font = highlight
      ? '800 22px "Manrope", system-ui, sans-serif'
      : '600 20px "Manrope", system-ui, sans-serif';
    ctx.fillText(label, 96, y);

    ctx.fillStyle = highlight ? '#059669' : '#141B29';
    ctx.font = highlight
      ? '800 28px "IBM Plex Mono", monospace'
      : '700 21px "IBM Plex Mono", monospace';
    ctx.fillText(val, 420, y, width - 516);
  });

  // Footer Bar
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 1344, width, 136);
  ctx.beginPath();
  ctx.moveTo(0, 1344);
  ctx.lineTo(width, 1344);
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#141B29';
  ctx.font = '700 22px "Manrope", system-ui, sans-serif';
  ctx.fillText(
    `Helpline & WhatsApp: ${ACADEMY_INFO.phoneDisplay}   |   Email: ${ACADEMY_INFO.email}`,
    64,
    1402,
  );
  ctx.fillStyle = '#64748B';
  ctx.font = '500 18px "Manrope", system-ui, sans-serif';
  ctx.fillText(
    'This is an electronically generated admission & fee receipt from Vision Academy.',
    64,
    1442,
  );

  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => {
      if (b) resolve(b);
      else reject(new Error('Failed to export receipt PNG.'));
    }, 'image/png');
  });

  return {blob, dataUrl};
}

export function triggerPngDownload(dataUrl: string, filename: string) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function printReceiptViaHiddenFrame(receiptImageDataUrl: string, title: string) {
  const existing = document.getElementById('va-print-frame');
  if (existing) {
    existing.remove();
  }

  const iframe = document.createElement('iframe');
  iframe.id = 'va-print-frame';
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.setAttribute('aria-hidden', 'true');
  document.body.appendChild(iframe);

  const frameWin = iframe.contentWindow;
  const doc = frameWin?.document;
  if (!doc || !frameWin) {
    iframe.remove();
    window.print();
    return;
  }

  const safeTitle = escapeHtml(title);
  doc.open();
  doc.write(`<!doctype html>
<html>
  <head>
    <title>${safeTitle}</title>
    <style>
      @page { size: A4 portrait; margin: 12mm; }
      body { margin: 0; display: flex; justify-content: center; align-items: flex-start; background: #fff; }
      img { max-width: 100%; max-height: 96vh; width: auto; height: auto; border: 1px solid #e2e8f0; }
    </style>
  </head>
  <body></body>
</html>`);
  doc.close();

  const img = doc.createElement('img');
  img.alt = title;
  img.onload = () => {
    try {
      frameWin.focus();
      frameWin.print();
    } catch {
      window.print();
    }
  };
  img.src = receiptImageDataUrl;
  doc.body.appendChild(img);
}
