(function (global) {
  'use strict';

  var A4_WIDTH = 1654; // 200 DPI
  var A4_HEIGHT = 2339;

  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      if (!String(src).startsWith('data:')) {
        img.crossOrigin = 'anonymous';
      }
      img.onload = function () { resolve(img); };
      img.onerror = function (err) { reject(err); };
      img.src = src;
    });
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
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

  function drawPhotoClipShape(ctx, x, y, w, h, shape) {
    if (shape === 'circle') {
      var radius = Math.min(w, h) / 2;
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

  function wrapTextLines(ctx, text, maxWidth) {
    var words = String(text || '').split(/\s+/);
    var lines = [];
    var current = '';
    for (var i = 0; i < words.length; i++) {
      var word = words[i];
      var test = current ? current + ' ' + word : word;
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

  function getEmblemGlyph(emblem) {
    switch (emblem) {
      case 'om': return 'ॐ';
      case 'ganesha': return 'श्री';
      case 'swastik': return '卐';
      case 'floral': return '✿';
      default: return '';
    }
  }

  function drawScallopedBand(ctx, color, isBottom) {
    var count = 20;
    var step = A4_WIDTH / count;
    var yBase = isBottom ? A4_HEIGHT : 0;
    var dir = isBottom ? -1 : 1;

    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    for (var i = 0; i < count; i++) {
      var x0 = i * step;
      var xm = x0 + step / 2;
      var x1 = x0 + step;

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

  function drawCornerFloral(ctx, color) {
    var corners = [
      { sx: 1, sy: 1, ox: 52, oy: 52 },
      { sx: -1, sy: 1, ox: A4_WIDTH - 52, oy: 52 },
      { sx: 1, sy: -1, ox: 52, oy: A4_HEIGHT - 52 },
      { sx: -1, sy: -1, ox: A4_WIDTH - 52, oy: A4_HEIGHT - 52 }
    ];
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    corners.forEach(function (c) {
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
    });
    ctx.restore();
  }

  function drawCornerScrolls(ctx, color) {
    var corners = [
      { sx: 1, sy: 1, ox: 56, oy: 56 },
      { sx: -1, sy: 1, ox: A4_WIDTH - 56, oy: 56 },
      { sx: 1, sy: -1, ox: 56, oy: A4_HEIGHT - 56 },
      { sx: -1, sy: -1, ox: A4_WIDTH - 56, oy: A4_HEIGHT - 56 }
    ];
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    corners.forEach(function (c) {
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
    });
    [46, A4_WIDTH - 46].forEach(function (xPos) {
      ctx.save();
      ctx.translate(xPos, A4_HEIGHT / 2);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-10, -10, 20, 20);
      ctx.restore();
    });
    ctx.restore();
  }

  function drawTealMandalas(ctx, color) {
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
    for (var i = 0; i < 12; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 6);
      ctx.beginPath();
      ctx.ellipse(0, -220, 42, 130, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    var corners = [
      { ox: 52, oy: 52, sa: 0, ea: Math.PI / 2 },
      { ox: A4_WIDTH - 52, oy: 52, sa: Math.PI / 2, ea: Math.PI },
      { ox: A4_WIDTH - 52, oy: A4_HEIGHT - 52, sa: Math.PI, ea: Math.PI * 1.5 },
      { ox: 52, oy: A4_HEIGHT - 52, sa: Math.PI * 1.5, ea: Math.PI * 2 }
    ];
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    corners.forEach(function (c) {
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(c.ox, c.oy, 105, c.sa, c.ea);
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(c.ox, c.oy, 72, c.sa, c.ea);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(c.ox, c.oy, 34, c.sa, c.ea);
      ctx.stroke();
    });
    [
      [A4_WIDTH / 2, 46, 0, Math.PI],
      [A4_WIDTH / 2, A4_HEIGHT - 46, Math.PI, Math.PI * 2]
    ].forEach(function (arc) {
      ctx.fillStyle = '#05333C';
      ctx.beginPath();
      ctx.arc(arc[0], arc[1], 92, arc[2], arc[3]);
      ctx.closePath();
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(arc[0], arc[1], 64, arc[2], arc[3]);
      ctx.stroke();
    });
    ctx.restore();
  }

  async function renderBiodataToCanvas(data, templates) {
    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch (e) {}
    }

    var D = global.VIVAH_DATA;
    var template = D.getTemplateById(data.templateId, templates);
    var variant = template.layoutVariant;
    var isDark = Boolean(template.isDarkTheme);
    var removed = {};
    (data.removedFields || []).forEach(function (k) { removed[k] = true; });
    var primaryColor = data.accentColorOverride || template.primaryColor;
    var borderColor = data.accentColorOverride || template.borderColor;
    var textColor = template.textColor || (isDark ? '#FAF3E0' : '#0D0D0D');
    var labelColor = template.labelColor || (isDark ? '#E5C158' : '#525252');
    var headingCentered = template.headingAlign === 'center';
    var photoCenteredTop = template.photoPosition === 'top-center';
    var labels = D.LANGUAGE_LABELS[data.language] || D.LANGUAGE_LABELS.en;
    var isSans = data.fontStyle === 'sans';
    var headingFont = isSans
      ? '"Poppins", "Noto Sans Devanagari", "Noto Sans Gujarati", sans-serif'
      : '"Playfair Display", "Noto Sans Devanagari", "Noto Sans Gujarati", Georgia, serif';

    var canvas = document.createElement('canvas');
    canvas.width = A4_WIDTH;
    canvas.height = A4_HEIGHT;
    var ctx = canvas.getContext('2d');

    if (variant === 'royal-maroon-gold') {
      var grad1 = ctx.createRadialGradient(A4_WIDTH / 2, A4_HEIGHT * 0.42, 80, A4_WIDTH / 2, A4_HEIGHT * 0.45, A4_HEIGHT * 0.65);
      grad1.addColorStop(0, '#5C0A10');
      grad1.addColorStop(0.65, '#48050A');
      grad1.addColorStop(1, '#370206');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, A4_WIDTH, A4_HEIGHT);
      drawScallopedBand(ctx, primaryColor, false);
      drawScallopedBand(ctx, primaryColor, true);
    } else if (variant === 'midnight-teal-mandala') {
      var grad2 = ctx.createRadialGradient(A4_WIDTH / 2, A4_HEIGHT * 0.42, 80, A4_WIDTH / 2, A4_HEIGHT * 0.45, A4_HEIGHT * 0.65);
      grad2.addColorStop(0, '#084854');
      grad2.addColorStop(0.65, '#05333C');
      grad2.addColorStop(1, '#032229');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, A4_WIDTH, A4_HEIGHT);
    } else {
      ctx.fillStyle = template.surfaceTint || '#FFFFFF';
      ctx.fillRect(0, 0, A4_WIDTH, A4_HEIGHT);
    }

    if (template.backgroundImageUrl) {
      try {
        var bgImg = await loadImage(template.backgroundImageUrl);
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
      } catch (e) {}
    }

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

    var cursorY = variant === 'midnight-teal-mandala' ? 185 : 155;
    ctx.textAlign = 'center';

    var emblemGlyph = getEmblemGlyph(data.emblem);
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
      ctx.font = '700 28px ' + headingFont;
      ctx.fillText(emblemGlyph, A4_WIDTH / 2, cursorY - 2);
      ctx.restore();
      cursorY += 48;
    }

    if (data.invocation && data.invocation.trim()) {
      ctx.fillStyle = primaryColor;
      ctx.font = variant === 'royal-maroon-gold' ? '700 44px ' + headingFont : '600 26px ' + headingFont;
      ctx.fillText(data.invocation.trim(), A4_WIDTH / 2, cursorY);
      cursorY += variant === 'royal-maroon-gold' ? 70 : 50;
    }

    if (data.documentTitle && data.documentTitle.trim()) {
      ctx.fillStyle = variant === 'ivory-gold-scroll' || variant === 'blush-floral' || isDark ? primaryColor : '#0D0D0D';
      ctx.font = '700 48px ' + headingFont;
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

    var photoW = data.photoShape === 'circle' ? 270 : 280;
    var photoH = data.photoShape === 'circle' ? 270 : 340;
    var photoX = photoCenteredTop ? (A4_WIDTH - photoW) / 2 : A4_WIDTH - 130 - photoW;
    var photoY = cursorY + 4;
    var hasPhotoSlot = Boolean(data.showPhoto);

    if (hasPhotoSlot) {
      ctx.save();
      drawPhotoClipShape(ctx, photoX, photoY, photoW, photoH, data.photoShape);
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.08)' : '#FDFBF7';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = variant === 'royal-maroon-gold' ? 'rgba(255,255,255,0.8)' : template.secondaryColor;
      ctx.stroke();

      if (data.photoDataUrl) {
        try {
          var pImg = await loadImage(data.photoDataUrl);
          ctx.save();
          drawPhotoClipShape(ctx, photoX + 6, photoY + 6, photoW - 12, photoH - 12, data.photoShape);
          ctx.clip();
          var innerW = photoW - 12;
          var innerH = photoH - 12;
          var scale = Math.max(innerW / pImg.width, innerH / pImg.height);
          var drawW = pImg.width * scale;
          var drawH = pImg.height * scale;
          ctx.drawImage(pImg, photoX + 6 + (innerW - drawW) / 2, photoY + 6 + (innerH - drawH) / 2, drawW, drawH);
          ctx.restore();
        } catch (e) {}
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
      if (photoCenteredTop) cursorY = photoY + photoH + 56;
    }

    var leftX = photoCenteredTop ? 260 : 130;
    var fullContentW = photoCenteredTop ? A4_WIDTH - 520 : A4_WIDTH - 260;

    function drawSectionHeading(title) {
      ctx.save();
      ctx.fillStyle = primaryColor;
      ctx.font = '700 30px ' + headingFont;
      if (headingCentered) {
        ctx.textAlign = 'center';
        ctx.fillText(variant === 'ivory-gold-scroll' ? title.toUpperCase() : title, A4_WIDTH / 2, cursorY);
      } else {
        ctx.textAlign = 'left';
        ctx.fillText(title, leftX, cursorY);
        if (variant === 'blush-floral') {
          var tw = ctx.measureText(title).width;
          ctx.strokeStyle = primaryColor;
          ctx.globalAlpha = 0.45;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(leftX, cursorY + 10);
          ctx.lineTo(leftX + tw, cursorY + 10);
          ctx.stroke();
        }
      }
      ctx.restore();
      cursorY += 42;
    }

    function drawRows(rows, sectionWidth, boldFirst) {
      var labelW = Math.min(340, sectionWidth * 0.38);
      var colonX = leftX + labelW;
      var valueX = variant === 'ivory-gold-scroll' ? colonX + 26 : colonX + 18;
      var valueMaxW = leftX + sectionWidth - valueX;

      rows.forEach(function (row, idx) {
        var val = row[1] && String(row[1]).trim();
        if (!val) return;
        ctx.save();
        ctx.textAlign = 'left';
        ctx.fillStyle = labelColor;
        ctx.font = (isDark ? '600' : '500') + ' 22px "Poppins", "Noto Sans Devanagari", "Noto Sans Gujarati", sans-serif';
        ctx.fillText(row[0], leftX, cursorY);

        if (variant === 'ivory-gold-scroll') {
          ctx.fillStyle = textColor;
          ctx.fillText(':', colonX, cursorY);
        }

        ctx.fillStyle = textColor;
        ctx.font = boldFirst && idx === 0
          ? '700 23px "Poppins", "Noto Sans Devanagari", "Noto Sans Gujarati", sans-serif'
          : '400 22px "Poppins", "Noto Sans Devanagari", "Noto Sans Gujarati", sans-serif';

        var lines = wrapTextLines(ctx, val, valueMaxW);
        lines.forEach(function (line, li) {
          ctx.fillText(line, valueX, cursorY + li * 29);
        });
        ctx.restore();
        cursorY += Math.max(36, lines.length * 29 + 8);
      });
    }

    function filterSection(entries, customSec) {
      var out = [];
      entries.forEach(function (e) {
        if (!removed[e[0]]) out.push([e[1], e[2]]);
      });
      (data.customFields || []).forEach(function (cf) {
        if (cf.section === customSec) out.push([cf.label, cf.value]);
      });
      return out;
    }

    var personalW = hasPhotoSlot && !photoCenteredTop ? fullContentW - photoW - 44 : fullContentW;
    var personalRows = filterSection([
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
      ['languagesKnown', labels.languagesKnown, data.languagesKnown]
    ], 'personal');

    drawSectionHeading(labels.personalSection);
    drawRows(personalRows, personalW, true);

    if (hasPhotoSlot && !photoCenteredTop && cursorY < photoY + photoH + 26) {
      cursorY = photoY + photoH + 26;
    } else {
      cursorY += 16;
    }

    var careerRows = filterSection([
      ['education', labels.education, data.education],
      ['college', labels.college, data.college],
      ['occupation', labels.occupation, data.occupation],
      ['employer', labels.employer, data.employer],
      ['workLocation', labels.workLocation, data.workLocation],
      ['annualIncome', labels.annualIncome, data.annualIncome]
    ], 'career');
    if (careerRows.some(function (r) { return r[1] && String(r[1]).trim(); })) {
      drawSectionHeading(labels.careerSection);
      drawRows(careerRows, fullContentW, true);
      cursorY += 16;
    }

    if (data.showFamilySection) {
      var familyRows = filterSection([
        ['fatherName', labels.fatherName, data.fatherName],
        ['motherName', labels.motherName, data.motherName],
        ['siblings', labels.siblings, data.siblings],
        ['familyWealth', labels.familyWealth, data.familyWealth],
        ['nativePlace', labels.nativePlace, data.nativePlace]
      ], 'family');
      if (familyRows.some(function (r) { return r[1] && String(r[1]).trim(); })) {
        drawSectionHeading(labels.familySection);
        drawRows(familyRows, fullContentW, false);
        cursorY += 16;
      }
    }

    if (data.showPartnerExpectations && data.partnerExpectations && data.partnerExpectations.trim()) {
      drawSectionHeading(labels.expectationsSection);
      ctx.save();
      ctx.textAlign = headingCentered ? 'center' : 'left';
      ctx.fillStyle = textColor;
      ctx.font = '400 22px "Poppins", "Noto Sans Devanagari", "Noto Sans Gujarati", sans-serif';
      var expLines = wrapTextLines(ctx, data.partnerExpectations.trim(), fullContentW);
      expLines.forEach(function (line, i) {
        ctx.fillText(line, headingCentered ? A4_WIDTH / 2 : leftX, cursorY + i * 29);
      });
      ctx.restore();
      cursorY += expLines.length * 29 + 20;
    }

    if (data.showContactSection) {
      var contactRows = filterSection([
        ['contactPhone', labels.contactPhone, data.contactPhone],
        ['parentPhone', labels.parentPhone, data.parentPhone],
        ['address', labels.address, data.address],
        ['email', labels.email, data.email]
      ], 'contact');
      if (contactRows.some(function (r) { return r[1] && String(r[1]).trim(); })) {
        drawSectionHeading(labels.contactSection);
        drawRows(contactRows, fullContentW, false);
      }
    }

    if (variant === 'royal-maroon-gold') {
      var lineY = Math.min(A4_HEIGHT - 110, cursorY + 46);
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

  // Zero-module pure Vanilla JS PDF 1.4 builder using DCTDecode (JPEG) stream on A4 (595.28 x 841.89 pt)
  function buildPdfBlobFromJpegCanvas(canvas) {
    var dataUrl = canvas.toDataURL('image/jpeg', 0.94);
    var base64 = dataUrl.split(',')[1];
    var bin = atob(base64);
    var jpegBytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) {
      jpegBytes[i] = bin.charCodeAt(i);
    }

    var encoder = new TextEncoder();
    var chunks = [];
    var offset = 0;
    var offsets = [0];

    function pushStr(str) {
      var bytes = encoder.encode(str);
      chunks.push(bytes);
      offset += bytes.length;
    }

    function pushBytes(u8) {
      chunks.push(u8);
      offset += u8.length;
    }

    pushStr('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');

    // 1: Catalog
    offsets[1] = offset;
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    // 2: Pages
    offsets[2] = offset;
    pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

    // 3: Page (A4 = 595.28 x 841.89 pt)
    offsets[3] = offset;
    pushStr('3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n');

    // 4: Image XObject
    offsets[4] = offset;
    pushStr(
      '4 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + canvas.width +
      ' /Height ' + canvas.height +
      ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpegBytes.length +
      ' >>\nstream\n'
    );
    pushBytes(jpegBytes);
    pushStr('\nendstream\nendobj\n');

    // 5: Content Stream
    var contentStr = 'q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';
    offsets[5] = offset;
    pushStr('5 0 obj\n<< /Length ' + contentStr.length + ' >>\nstream\n' + contentStr + '\nendstream\nendobj\n');

    // Cross-reference table
    var xrefOffset = offset;
    pushStr('xref\n0 6\n0000000000 65535 f \n');
    for (var objIdx = 1; objIdx <= 5; objIdx++) {
      var offStr = String(offsets[objIdx]).padStart(10, '0');
      pushStr(offStr + ' 00000 n \n');
    }

    pushStr('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xrefOffset + '\n%%EOF');

    return new Blob(chunks, { type: 'application/pdf' });
  }

  function triggerBlobDownload(url, filename) {
    var link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  async function downloadPng(data, templates) {
    var canvas = await renderBiodataToCanvas(data, templates);
    var pngUrl = canvas.toDataURL('image/png');
    var safeName = (data.fullName || 'Biodata').replace(/[^a-zA-Z0-9_-]+/g, '_');
    triggerBlobDownload(pngUrl, 'Vivah_Biodata_' + safeName + '.png');
  }

  async function downloadPdf(data, templates) {
    var canvas = await renderBiodataToCanvas(data, templates);
    var pdfBlob = buildPdfBlobFromJpegCanvas(canvas);
    var blobUrl = URL.createObjectURL(pdfBlob);
    var safeName = (data.fullName || 'Biodata').replace(/[^a-zA-Z0-9_-]+/g, '_');
    triggerBlobDownload(blobUrl, 'Vivah_Biodata_' + safeName + '.pdf');
    setTimeout(function () { URL.revokeObjectURL(blobUrl); }, 4000);
  }

  global.VivahExport = {
    downloadPng: downloadPng,
    downloadPdf: downloadPdf
  };
})(window);
