import { jsPDF } from 'jspdf';
import type { BiodataFormData, EmblemType, TemplateConfig } from '../types/biodata';
import { getTemplateById, LANGUAGE_LABELS } from '../data/templates';

const A4_WIDTH = 1654; // 200 DPI
const A4_HEIGHT = 2339;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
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

function drawPhotoClipShape(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  shape: BiodataFormData['photoShape']
) {
  if (shape === 'circle') {
    const radius = Math.min(w, h) / 2;
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h / 2, radius, 0, Math.PI * 2);
    ctx.closePath();
    return;
  }
  if (shape === 'square') {
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.closePath();
    return;
  }
  drawRoundedRect(ctx, x, y, w, h, 18);
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : ['—'];
}

function getEmblemGlyph(emblem: EmblemType): string {
  switch (emblem) {
    case 'om':
      return 'ॐ';
    case 'ganesha':
      return 'श्री';
    case 'swastik':
      return '卐';
    case 'floral':
      return '✿';
    default:
      return '';
  }
}

function drawScallopedBand(ctx: CanvasRenderingContext2D, color: string, isBottom: boolean) {
  const count = 20;
  const step = A4_WIDTH / count;
  const yBase = isBottom ? A4_HEIGHT : 0;
  const dir = isBottom ? -1 : 1;

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const x0 = i * step;
    const xm = x0 + step / 2;
    const x1 = x0 + step;

    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(x0, yBase + dir * 18);
    ctx.quadraticCurveTo(xm, yBase + dir * 74, x1, yBase + dir * 18);
    ctx.stroke();

    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x0 + 10, yBase + dir * 4);
    ctx.quadraticCurveTo(xm, yBase + dir * 56, x1 - 10, yBase + dir * 4);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(xm, yBase + dir * 12);
    ctx.lineTo(xm + 10, yBase + dir * 32);
    ctx.lineTo(xm, yBase + dir * 46);
    ctx.lineTo(xm - 10, yBase + dir * 32);
    ctx.closePath();
    ctx.globalAlpha = 0.75;
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.beginPath();
    ctx.arc(xm, yBase + dir * 57, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawCornerFloral(ctx: CanvasRenderingContext2D, color: string) {
  const corners: Array<{ sx: number; sy: number; ox: number; oy: number }> = [
    { sx: 1, sy: 1, ox: 52, oy: 52 },
    { sx: -1, sy: 1, ox: A4_WIDTH - 52, oy: 52 },
    { sx: 1, sy: -1, ox: 52, oy: A4_HEIGHT - 52 },
    { sx: -1, sy: -1, ox: A4_WIDTH - 52, oy: A4_HEIGHT - 52 },
  ];
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  for (const c of corners) {
    ctx.save();
    ctx.translate(c.ox, c.oy);
    ctx.scale(c.sx, c.sy);

    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(16, 140);
    ctx.bezierCurveTo(16, 70, 50, 28, 140, 16);
    ctx.stroke();

    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(42, 42, 11, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(42, 42, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(92, 24, 4, 0, Math.PI * 2);
    ctx.arc(24, 92, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function drawCornerScrolls(ctx: CanvasRenderingContext2D, color: string) {
  const corners: Array<{ sx: number; sy: number; ox: number; oy: number }> = [
    { sx: 1, sy: 1, ox: 56, oy: 56 },
    { sx: -1, sy: 1, ox: A4_WIDTH - 56, oy: 56 },
    { sx: 1, sy: -1, ox: 56, oy: A4_HEIGHT - 56 },
    { sx: -1, sy: -1, ox: A4_WIDTH - 56, oy: A4_HEIGHT - 56 },
  ];
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  for (const c of corners) {
    ctx.save();
    ctx.translate(c.ox, c.oy);
    ctx.scale(c.sx, c.sy);

    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(24, 130);
    ctx.bezierCurveTo(24, 62, 62, 24, 130, 24);
    ctx.stroke();

    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(124, 34, 11, Math.PI * 0.5, Math.PI * 2.1);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(34, 124, 11, 0, Math.PI * 1.6);
    ctx.stroke();
    ctx.restore();
  }

  // Mid-side diamonds
  for (const xPos of [46, A4_WIDTH - 46]) {
    ctx.save();
    ctx.translate(xPos, A4_HEIGHT / 2);
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-10, -10, 20, 20);
    ctx.restore();
  }
  ctx.restore();
}

function drawTealMandalas(ctx: CanvasRenderingContext2D, color: string) {
  // Subtle large center mandala watermark
  ctx.save();
  ctx.translate(A4_WIDTH / 2, A4_HEIGHT / 2);
  ctx.strokeStyle = color;
  ctx.globalAlpha = 0.08;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 420, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 290, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 6);
    ctx.beginPath();
    ctx.ellipse(0, -220, 42, 130, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // Corner quarter-mandalas
  const corners: Array<{ ox: number; oy: number; startAngle: number; endAngle: number }> = [
    { ox: 52, oy: 52, startAngle: 0, endAngle: Math.PI / 2 },
    { ox: A4_WIDTH - 52, oy: 52, startAngle: Math.PI / 2, endAngle: Math.PI },
    { ox: A4_WIDTH - 52, oy: A4_HEIGHT - 52, startAngle: Math.PI, endAngle: Math.PI * 1.5 },
    { ox: 52, oy: A4_HEIGHT - 52, startAngle: Math.PI * 1.5, endAngle: Math.PI * 2 },
  ];

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  for (const c of corners) {
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(c.ox, c.oy, 105, c.startAngle, c.endAngle);
    ctx.stroke();

    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(c.ox, c.oy, 72, c.startAngle, c.endAngle);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(c.ox, c.oy, 34, c.startAngle, c.endAngle);
    ctx.stroke();
  }

  // Top & Bottom center half-mandala medallions
  for (const [cx, cy, sa, ea] of [
    [A4_WIDTH / 2, 46, 0, Math.PI],
    [A4_WIDTH / 2, A4_HEIGHT - 46, Math.PI, Math.PI * 2],
  ] as Array<[number, number, number, number]>) {
    ctx.fillStyle = '#05333C';
    ctx.beginPath();
    ctx.arc(cx, cy, 92, sa, ea);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 64, sa, ea);
    ctx.stroke();
  }
  ctx.restore();
}

export async function renderBiodataToCanvas(
  data: BiodataFormData,
  templates?: TemplateConfig[]
): Promise<HTMLCanvasElement> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const template = getTemplateById(data.templateId, templates);
  const variant = template.layoutVariant;
  const isDark = Boolean(template.isDarkTheme);
  const removed = new Set(data.removedFields ?? []);
  const primaryColor = data.accentColorOverride || template.primaryColor;
  const borderColor = data.accentColorOverride || template.borderColor;
  const textColor = template.textColor || (isDark ? '#FAF3E0' : '#0D0D0D');
  const labelColor = template.labelColor || (isDark ? '#E5C158' : '#525252');
  const headingCentered = template.headingAlign === 'center';
  const photoCenteredTop = template.photoPosition === 'top-center';
  const labels = LANGUAGE_LABELS[data.language] ?? LANGUAGE_LABELS.en;
  const isSans = data.fontStyle === 'sans';
  const headingFont = isSans
    ? '"Poppins", "Noto Sans Devanagari", "Noto Sans Gujarati", sans-serif'
    : '"Playfair Display", "Noto Sans Devanagari", "Noto Sans Gujarati", Georgia, serif';

  const canvas = document.createElement('canvas');
  canvas.width = A4_WIDTH;
  canvas.height = A4_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  // Full background fill
  if (variant === 'royal-maroon-gold') {
    const grad = ctx.createRadialGradient(
      A4_WIDTH / 2,
      A4_HEIGHT * 0.42,
      80,
      A4_WIDTH / 2,
      A4_HEIGHT * 0.45,
      A4_HEIGHT * 0.65
    );
    grad.addColorStop(0, '#5C0A10');
    grad.addColorStop(0.65, '#48050A');
    grad.addColorStop(1, '#370206');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, A4_WIDTH, A4_HEIGHT);
    drawScallopedBand(ctx, primaryColor, false);
    drawScallopedBand(ctx, primaryColor, true);
  } else if (variant === 'midnight-teal-mandala') {
    const grad = ctx.createRadialGradient(
      A4_WIDTH / 2,
      A4_HEIGHT * 0.42,
      80,
      A4_WIDTH / 2,
      A4_HEIGHT * 0.45,
      A4_HEIGHT * 0.65
    );
    grad.addColorStop(0, '#084854');
    grad.addColorStop(0.65, '#05333C');
    grad.addColorStop(1, '#032229');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, A4_WIDTH, A4_HEIGHT);
  } else {
    ctx.fillStyle = template.surfaceTint || '#FFFFFF';
    ctx.fillRect(0, 0, A4_WIDTH, A4_HEIGHT);
  }

  // Admin uploaded ready-made background
  if (template.backgroundImageUrl) {
    try {
      const bgImg = await loadImage(template.backgroundImageUrl);
      ctx.save();
      ctx.globalAlpha = template.isReadyMade ? 1 : 0.22;
      if (template.isReadyMade) {
        ctx.drawImage(bgImg, 0, 0, A4_WIDTH, A4_HEIGHT);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.76)';
        drawRoundedRect(ctx, 88, 88, A4_WIDTH - 176, A4_HEIGHT - 176, 20);
        ctx.fill();
      } else {
        ctx.drawImage(bgImg, 46, 46, A4_WIDTH - 92, A4_HEIGHT - 92);
      }
      ctx.restore();
    } catch {
      // Ignore failed background image load
    }
  }

  // Template Borders
  if (variant === 'blush-floral') {
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 6;
    ctx.strokeRect(46, 46, A4_WIDTH - 92, A4_HEIGHT - 92);
    ctx.lineWidth = 2;
    ctx.strokeRect(64, 64, A4_WIDTH - 128, A4_HEIGHT - 128);
    drawCornerFloral(ctx, primaryColor);
  } else if (variant === 'ivory-gold-scroll') {
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, A4_WIDTH - 48, A4_HEIGHT - 48);
    ctx.strokeStyle = primaryColor;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(54, 54, A4_WIDTH - 108, A4_HEIGHT - 108);
    ctx.globalAlpha = 1;
    drawCornerScrolls(ctx, primaryColor);
  } else if (variant === 'midnight-teal-mandala') {
    ctx.save();
    ctx.strokeStyle = primaryColor;
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 8]);
    ctx.strokeRect(52, 52, A4_WIDTH - 104, A4_HEIGHT - 104);
    ctx.restore();
    drawTealMandalas(ctx, primaryColor);
  } else if (!variant && template.borderStyle !== 'none') {
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 6;
    ctx.strokeRect(46, 46, A4_WIDTH - 92, A4_HEIGHT - 92);
  }

  let cursorY = variant === 'midnight-teal-mandala' ? 185 : 155;
  ctx.textAlign = 'center';

  const emblemGlyph = getEmblemGlyph(data.emblem);
  if (emblemGlyph) {
    ctx.save();
    ctx.strokeStyle = template.secondaryColor;
    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.1)' : '#FFFFFF';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(A4_WIDTH / 2, cursorY - 12, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = primaryColor;
    ctx.font = `700 28px ${headingFont}`;
    ctx.fillText(emblemGlyph, A4_WIDTH / 2, cursorY - 2);
    ctx.restore();
    cursorY += 48;
  }

  if (data.invocation.trim()) {
    ctx.fillStyle = primaryColor;
    ctx.font =
      variant === 'royal-maroon-gold'
        ? `700 44px ${headingFont}`
        : `600 26px ${headingFont}`;
    ctx.fillText(data.invocation.trim(), A4_WIDTH / 2, cursorY);
    cursorY += variant === 'royal-maroon-gold' ? 70 : 50;
  }

  if (data.documentTitle.trim()) {
    ctx.fillStyle =
      variant === 'ivory-gold-scroll' || variant === 'blush-floral' || isDark
        ? primaryColor
        : '#0D0D0D';
    ctx.font = `700 48px ${headingFont}`;
    ctx.fillText(data.documentTitle.trim().toUpperCase(), A4_WIDTH / 2, cursorY);
    cursorY += 20;

    if (variant === 'blush-floral') {
      ctx.strokeStyle = primaryColor;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(A4_WIDTH / 2 - 140, cursorY);
      ctx.lineTo(A4_WIDTH / 2 + 140, cursorY);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    cursorY += 54;
  }

  // Photo box geometry
  const photoW = data.photoShape === 'circle' ? 270 : 280;
  const photoH = data.photoShape === 'circle' ? 270 : 340;
  const photoX = photoCenteredTop ? (A4_WIDTH - photoW) / 2 : A4_WIDTH - 130 - photoW;
  const photoY = cursorY + 4;
  const hasPhotoSlot = data.showPhoto;

  if (hasPhotoSlot) {
    ctx.save();
    drawPhotoClipShape(ctx, photoX, photoY, photoW, photoH, data.photoShape);
    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.08)' : '#FDFBF7';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle =
      variant === 'royal-maroon-gold' ? 'rgba(255,255,255,0.8)' : template.secondaryColor;
    ctx.stroke();

    if (data.photoDataUrl) {
      try {
        const img = await loadImage(data.photoDataUrl);
        ctx.save();
        drawPhotoClipShape(
          ctx,
          photoX + 6,
          photoY + 6,
          photoW - 12,
          photoH - 12,
          data.photoShape
        );
        ctx.clip();

        const innerW = photoW - 12;
        const innerH = photoH - 12;
        const scale = Math.max(innerW / img.width, innerH / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const dx = photoX + 6 + (innerW - drawW) / 2;
        const dy = photoY + 6 + (innerH - drawH) / 2;
        ctx.drawImage(img, dx, dy, drawW, drawH);
        ctx.restore();
      } catch {
        ctx.fillStyle = isDark ? '#E5E5E5' : '#A3A3A3';
        ctx.font = '500 20px "Poppins", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Photo', photoX + photoW / 2, photoY + photoH / 2);
      }
    } else {
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.35)' : primaryColor;
      ctx.globalAlpha = isDark ? 0.55 : 0.25;
      ctx.beginPath();
      ctx.arc(photoX + photoW / 2, photoY + photoH * 0.38, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(photoX + photoW / 2, photoY + photoH * 0.72, 68, Math.PI, 0);
      ctx.fill();
      ctx.globalAlpha = 0.75;
      ctx.font = '500 18px "Poppins", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('PROFILE PHOTO', photoX + photoW / 2, photoY + photoH - 28);
    }
    ctx.restore();

    if (photoCenteredTop) {
      cursorY = photoY + photoH + 56;
    }
  }

  const leftX = photoCenteredTop ? 260 : 130;
  const fullContentW = photoCenteredTop ? A4_WIDTH - 520 : A4_WIDTH - 260;

  const drawSectionHeading = (title: string) => {
    ctx.save();
    ctx.fillStyle = primaryColor;
    ctx.font = `700 30px ${headingFont}`;
    if (headingCentered) {
      ctx.textAlign = 'center';
      ctx.fillText(
        variant === 'ivory-gold-scroll' ? title.toUpperCase() : title,
        A4_WIDTH / 2,
        cursorY
      );
    } else {
      ctx.textAlign = 'left';
      ctx.fillText(title, leftX, cursorY);
      if (variant === 'blush-floral') {
        const textW = ctx.measureText(title).width;
        ctx.strokeStyle = primaryColor;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(leftX, cursorY + 10);
        ctx.lineTo(leftX + textW, cursorY + 10);
        ctx.stroke();
      }
    }
    ctx.restore();
    cursorY += 42;
  };

  const drawRows = (
    rows: Array<[string, string]>,
    sectionWidth: number,
    boldFirstValue = false
  ) => {
    const labelW = Math.min(340, sectionWidth * 0.38);
    const colonX = leftX + labelW;
    const valueX = variant === 'ivory-gold-scroll' ? colonX + 26 : colonX + 18;
    const valueMaxW = leftX + sectionWidth - valueX;

    rows.forEach(([label, rawVal], idx) => {
      const value = rawVal?.trim();
      if (!value) return;

      ctx.save();
      ctx.textAlign = 'left';
      ctx.fillStyle = labelColor;
      ctx.font = `${isDark ? '600' : '500'} 22px "Poppins", "Noto Sans Devanagari", "Noto Sans Gujarati", sans-serif`;
      ctx.fillText(label, leftX, cursorY);

      if (variant === 'ivory-gold-scroll') {
        ctx.fillStyle = textColor;
        ctx.fillText(':', colonX, cursorY);
      }

      ctx.fillStyle = textColor;
      ctx.font =
        boldFirstValue && idx === 0
          ? '700 23px "Poppins", "Noto Sans Devanagari", "Noto Sans Gujarati", sans-serif'
          : '400 22px "Poppins", "Noto Sans Devanagari", "Noto Sans Gujarati", sans-serif';

      const lines = wrapTextLines(ctx, value, valueMaxW);
      lines.forEach((line, lineIdx) => {
        ctx.fillText(line, valueX, cursorY + lineIdx * 29);
      });
      ctx.restore();

      cursorY += Math.max(36, lines.length * 29 + 8);
    });
  };

  const personalWidth =
    hasPhotoSlot && !photoCenteredTop ? fullContentW - photoW - 44 : fullContentW;

  const personalRowEntries: Array<[string, string, string]> = [
    ['fullName', labels.fullName, data.fullName],
    ['dob', labels.dob, data.dob],
    ['birthTime', labels.birthTime, data.birthTime],
    ['birthPlace', labels.birthPlace, data.birthPlace],
    ['rashiGothra', labels.rashiGothra, data.rashiGothra],
    ['height', labels.height, data.height],
    ['complexion', labels.complexion, data.complexion],
    ['bloodGroup', labels.bloodGroup, data.bloodGroup],
    ['manglik', labels.manglik, data.manglik],
    ['diet', labels.diet, data.diet],
    ['religionCaste', labels.religionCaste, data.religionCaste],
    ['hobbies', labels.hobbies, data.hobbies],
    ['languagesKnown', labels.languagesKnown, data.languagesKnown],
  ];

  const personalRows: Array<[string, string]> = [
    ...personalRowEntries
      .filter(([key]) => !removed.has(key))
      .map(([, l, v]): [string, string] => [l, v]),
    ...data.customFields
      .filter((f) => f.section === 'personal')
      .map((f): [string, string] => [f.label, f.value]),
  ];

  drawSectionHeading(labels.personalSection);
  drawRows(personalRows, personalWidth, true);

  if (hasPhotoSlot && !photoCenteredTop && cursorY < photoY + photoH + 26) {
    cursorY = photoY + photoH + 26;
  } else {
    cursorY += 16;
  }

  // Career Section
  const careerRowEntries: Array<[string, string, string]> = [
    ['education', labels.education, data.education],
    ['college', labels.college, data.college],
    ['occupation', labels.occupation, data.occupation],
    ['employer', labels.employer, data.employer],
    ['workLocation', labels.workLocation, data.workLocation],
    ['annualIncome', labels.annualIncome, data.annualIncome],
  ];
  const careerRows: Array<[string, string]> = [
    ...careerRowEntries
      .filter(([key]) => !removed.has(key))
      .map(([, l, v]): [string, string] => [l, v]),
    ...data.customFields
      .filter((f) => f.section === 'career')
      .map((f): [string, string] => [f.label, f.value]),
  ];
  if (careerRows.some(([, v]) => v?.trim())) {
    drawSectionHeading(labels.careerSection);
    drawRows(careerRows, fullContentW, true);
    cursorY += 16;
  }

  // Family Section
  if (data.showFamilySection) {
    const familyRowEntries: Array<[string, string, string]> = [
      ['fatherName', labels.fatherName, data.fatherName],
      ['motherName', labels.motherName, data.motherName],
      ['siblings', labels.siblings, data.siblings],
      ['familyWealth', labels.familyWealth, data.familyWealth],
      ['nativePlace', labels.nativePlace, data.nativePlace],
    ];
    const familyRows: Array<[string, string]> = [
      ...familyRowEntries
        .filter(([key]) => !removed.has(key))
        .map(([, l, v]): [string, string] => [l, v]),
      ...data.customFields
        .filter((f) => f.section === 'family')
        .map((f): [string, string] => [f.label, f.value]),
    ];
    if (familyRows.some(([, v]) => v?.trim())) {
      drawSectionHeading(labels.familySection);
      drawRows(familyRows, fullContentW);
      cursorY += 16;
    }
  }

  // Partner Expectations
  if (data.showPartnerExpectations && data.partnerExpectations?.trim()) {
    drawSectionHeading(labels.expectationsSection);
    ctx.save();
    ctx.textAlign = headingCentered ? 'center' : 'left';
    ctx.fillStyle = textColor;
    ctx.font = '400 22px "Poppins", "Noto Sans Devanagari", "Noto Sans Gujarati", sans-serif';
    const lines = wrapTextLines(ctx, data.partnerExpectations.trim(), fullContentW);
    lines.forEach((line, idx) => {
      ctx.fillText(line, headingCentered ? A4_WIDTH / 2 : leftX, cursorY + idx * 29);
    });
    ctx.restore();
    cursorY += lines.length * 29 + 20;
  }

  // Contact Section
  if (data.showContactSection) {
    const contactRowEntries: Array<[string, string, string]> = [
      ['contactPhone', labels.contactPhone, data.contactPhone],
      ['parentPhone', labels.parentPhone, data.parentPhone],
      ['address', labels.address, data.address],
      ['email', labels.email, data.email],
    ];
    const contactRows: Array<[string, string]> = [
      ...contactRowEntries
        .filter(([key]) => !removed.has(key))
        .map(([, l, v]): [string, string] => [l, v]),
      ...data.customFields
        .filter((f) => f.section === 'contact')
        .map((f): [string, string] => [f.label, f.value]),
    ];
    if (contactRows.some(([, v]) => v?.trim())) {
      drawSectionHeading(labels.contactSection);
      drawRows(contactRows, fullContentW);
    }
  }

  // Bottom flourish line for Royal Maroon Gold
  if (variant === 'royal-maroon-gold') {
    const lineY = Math.min(A4_HEIGHT - 110, cursorY + 46);
    ctx.save();
    ctx.strokeStyle = primaryColor;
    ctx.fillStyle = primaryColor;
    ctx.globalAlpha = 0.75;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(A4_WIDTH / 2 - 220, lineY);
    ctx.lineTo(A4_WIDTH / 2 - 24, lineY);
    ctx.moveTo(A4_WIDTH / 2 + 24, lineY);
    ctx.lineTo(A4_WIDTH / 2 + 220, lineY);
    ctx.stroke();

    ctx.translate(A4_WIDTH / 2, lineY);
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-7, -7, 14, 14);
    ctx.restore();
  }

  return canvas;
}

export async function downloadBiodataPdf(
  data: BiodataFormData,
  templates?: TemplateConfig[]
): Promise<void> {
  const canvas = await renderBiodataToCanvas(data, templates);
  const imgData = canvas.toDataURL('image/jpeg', 0.96);

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
  const safeName = (data.fullName || 'Biodata').replace(/[^a-zA-Z0-9_-]+/g, '_');
  pdf.save(`Vivah_Biodata_${safeName}.pdf`);
}

export async function downloadBiodataPng(
  data: BiodataFormData,
  templates?: TemplateConfig[]
): Promise<void> {
  const canvas = await renderBiodataToCanvas(data, templates);
  const pngUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  const safeName = (data.fullName || 'Biodata').replace(/[^a-zA-Z0-9_-]+/g, '_');
  link.href = pngUrl;
  link.download = `Vivah_Biodata_${safeName}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
