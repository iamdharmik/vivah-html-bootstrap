(function (global) {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getEmblemSymbol(emblem) {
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

  function stripExamplePrefix(text) {
    return String(text || '').replace(/^e\.g\.\s*/i, '');
  }

  function scallopedGoldBand(color, flip, uid) {
    var patId = (flip ? 'scallop-bot-' : 'scallop-top-') + uid;
    return (
      '<svg viewBox="0 0 600 28" preserveAspectRatio="none" class="w-100 pointer-events-none" style="height:22px;display:block;' +
      (flip ? 'transform:rotate(180deg);' : '') +
      '" aria-hidden="true">' +
      '<defs><pattern id="' + patId + '" width="30" height="28" patternUnits="userSpaceOnUse">' +
      '<path d="M0,0 L30,0 L30,7 Q15,27 0,7 Z" fill="none" stroke="' + color + '" stroke-width="1.4"/>' +
      '<path d="M4,0 Q15,21 26,0" fill="none" stroke="' + color + '" stroke-width="1" opacity="0.85"/>' +
      '<path d="M15,4 L19,12 L15,17 L11,12 Z" fill="' + color + '" opacity="0.75"/>' +
      '<circle cx="15" cy="21" r="1.4" fill="' + color + '"/>' +
      '<circle cx="0" cy="10" r="1.2" fill="' + color + '"/>' +
      '<circle cx="30" cy="10" r="1.2" fill="' + color + '"/>' +
      '</pattern></defs>' +
      '<rect x="0" y="0" width="600" height="28" fill="url(#' + patId + ')"/>' +
      '</svg>'
    );
  }

  function floralCornerSvg(color, pos) {
    var styles = {
      tl: 'top:10px;left:10px;',
      tr: 'top:10px;right:10px;transform:scaleX(-1);',
      bl: 'bottom:10px;left:10px;transform:scaleY(-1);',
      br: 'bottom:10px;right:10px;transform:scale(-1);'
    };
    return (
      '<svg viewBox="0 0 64 64" style="position:absolute;width:48px;height:48px;pointer-events:none;' + styles[pos] + '" aria-hidden="true">' +
      '<path d="M6,56 C6,34 18,16 56,6" fill="none" stroke="' + color + '" stroke-width="1.4" opacity="0.75"/>' +
      '<path d="M12,48 C18,32 28,20 48,14" fill="none" stroke="' + color + '" stroke-width="1.2" opacity="0.65"/>' +
      '<circle cx="16" cy="16" r="4" fill="none" stroke="' + color + '" stroke-width="1.3"/>' +
      '<circle cx="16" cy="16" r="1.6" fill="' + color + '"/>' +
      '<path d="M24,10 Q28,6 32,11 Q27,15 24,10 Z" fill="' + color + '" opacity="0.7"/>' +
      '<path d="M10,24 Q6,28 11,32 Q15,27 10,24 Z" fill="' + color + '" opacity="0.7"/>' +
      '<circle cx="38" cy="10" r="1.5" fill="' + color + '" opacity="0.75"/>' +
      '<circle cx="10" cy="38" r="1.5" fill="' + color + '" opacity="0.75"/>' +
      '</svg>'
    );
  }

  function scrollCornerSvg(color, pos) {
    var styles = {
      tl: 'top:12px;left:12px;',
      tr: 'top:12px;right:12px;transform:scaleX(-1);',
      bl: 'bottom:12px;left:12px;transform:scaleY(-1);',
      br: 'bottom:12px;right:12px;transform:scale(-1);'
    };
    return (
      '<svg viewBox="0 0 72 72" style="position:absolute;width:54px;height:54px;pointer-events:none;' + styles[pos] + '" aria-hidden="true">' +
      '<path d="M4,66 L4,14 C4,7 10,4 18,4 L66,4" fill="none" stroke="' + color + '" stroke-width="1.4"/>' +
      '<path d="M12,50 C12,26 24,12 52,12 C59,12 62,18 56,22 C51,25 46,20 49,15" fill="none" stroke="' + color + '" stroke-width="1.2" opacity="0.85"/>' +
      '<path d="M22,36 C28,26 36,22 44,24 C47,25 46,30 41,30 C37,30 35,26 38,24" fill="none" stroke="' + color + '" stroke-width="1.1" opacity="0.75"/>' +
      '<path d="M12,32 Q18,28 16,37 Q10,36 12,32 Z" fill="' + color + '" opacity="0.55"/>' +
      '<path d="M32,12 Q28,18 37,16 Q36,10 32,12 Z" fill="' + color + '" opacity="0.55"/>' +
      '</svg>'
    );
  }

  function mandalaCornerSvg(color, pos) {
    var styles = {
      tl: 'top:10px;left:10px;',
      tr: 'top:10px;right:10px;transform:scaleX(-1);',
      bl: 'bottom:10px;left:10px;transform:scaleY(-1);',
      br: 'bottom:10px;right:10px;transform:scale(-1);'
    };
    return (
      '<svg viewBox="0 0 64 64" style="position:absolute;width:54px;height:54px;pointer-events:none;' + styles[pos] + '" aria-hidden="true">' +
      '<path d="M4,4 L36,4 A32,32 0 0,1 4,36 Z" fill="none" stroke="' + color + '" stroke-width="1.1" opacity="0.8"/>' +
      '<path d="M4,4 L24,4 A20,20 0 0,1 4,24 Z" fill="none" stroke="' + color + '" stroke-width="1" opacity="0.75"/>' +
      '<path d="M4,4 Q20,8 26,26 Q8,20 4,4 Z" fill="' + color + '" opacity="0.35"/>' +
      '<path d="M4,4 Q34,2 40,12 Q24,18 4,4 Z" fill="none" stroke="' + color + '" stroke-width="1" opacity="0.8"/>' +
      '<path d="M4,4 Q2,34 12,40 Q18,24 4,4 Z" fill="none" stroke="' + color + '" stroke-width="1" opacity="0.8"/>' +
      '<circle cx="14" cy="14" r="2.2" fill="' + color + '"/>' +
      '</svg>'
    );
  }

  function edgeMandalaMedallion(color, pos) {
    var style =
      pos === 'top'
        ? 'top:4px;left:50%;transform:translateX(-50%);'
        : 'bottom:4px;left:50%;transform:translateX(-50%) rotate(180deg);';
    return (
      '<svg viewBox="0 0 120 42" style="position:absolute;width:96px;height:32px;pointer-events:none;' + style + '" aria-hidden="true">' +
      '<path d="M10,0 A50,38 0 0,0 110,0 Z" fill="#05333C" stroke="' + color + '" stroke-width="1.4"/>' +
      '<path d="M26,0 A34,26 0 0,0 94,0" fill="none" stroke="' + color + '" stroke-width="1" opacity="0.8"/>' +
      '<path d="M60,2 L66,18 L60,28 L54,18 Z" fill="' + color + '" opacity="0.8"/>' +
      '<circle cx="60" cy="31" r="2" fill="' + color + '"/>' +
      '</svg>'
    );
  }

  function centerMandalaWatermark(color) {
    var petals = '';
    for (var i = 0; i < 12; i++) {
      petals +=
        '<ellipse cx="100" cy="52" rx="10" ry="28" fill="none" stroke="' +
        color +
        '" stroke-width="1.2" transform="rotate(' + i * 30 + ' 100 100)"/>';
    }
    return (
      '<svg viewBox="0 0 200 200" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:288px;height:288px;opacity:0.07;pointer-events:none;" aria-hidden="true">' +
      '<circle cx="100" cy="100" r="88" fill="none" stroke="' + color + '" stroke-width="2"/>' +
      '<circle cx="100" cy="100" r="64" fill="none" stroke="' + color + '" stroke-width="1.5" stroke-dasharray="4 4"/>' +
      '<circle cx="100" cy="100" r="38" fill="none" stroke="' + color + '" stroke-width="1.5"/>' +
      petals +
      '</svg>'
    );
  }

  function renderSheetHtml(data, allTemplates, uidSuffix) {
    var D = global.VIVAH_DATA;
    var template = D.getTemplateById(data.templateId, allTemplates);
    var variant = template.layoutVariant;
    var isDark = Boolean(template.isDarkTheme);
    var removed = {};
    (data.removedFields || []).forEach(function (k) {
      removed[k] = true;
    });

    var primaryColor = data.accentColorOverride || template.primaryColor;
    var borderColor = data.accentColorOverride || template.borderColor;
    var textColor = template.textColor || (isDark ? '#FAF3E0' : '#0D0D0D');
    var labelColor = template.labelColor || (isDark ? '#E5C158' : '#525252');
    var headingCentered = template.headingAlign === 'center';
    var photoCenteredTop = template.photoPosition === 'top-center';
    var labels = D.LANGUAGE_LABELS[data.language] || D.LANGUAGE_LABELS.en;
    var emblemGlyph = getEmblemSymbol(data.emblem);
    var isSerif = data.fontStyle !== 'sans';
    var uid = uidSuffix || 'main';

    var hasAnyUserInput = Boolean(
      (data.fullName && data.fullName.trim()) ||
        (data.dob && data.dob.trim()) ||
        (data.birthTime && data.birthTime.trim()) ||
        (data.birthPlace && data.birthPlace.trim()) ||
        (data.rashiGothra && data.rashiGothra.trim()) ||
        (data.height && data.height.trim()) ||
        (data.education && data.education.trim()) ||
        (data.occupation && data.occupation.trim()) ||
        (data.fatherName && data.fatherName.trim()) ||
        (data.motherName && data.motherName.trim()) ||
        (data.contactPhone && data.contactPhone.trim()) ||
        (data.address && data.address.trim()) ||
        (data.email && data.email.trim()) ||
        (data.partnerExpectations && data.partnerExpectations.trim()) ||
        (data.customFields && data.customFields.length > 0)
    );

    function valOrDemo(val, ph) {
      if (val && String(val).trim()) return { text: String(val), isDemo: false };
      if (!hasAnyUserInput) return { text: stripExamplePrefix(ph), isDemo: true };
      return { text: '', isDemo: false };
    }

    function buildItems(pairs, sectionName) {
      var out = [];
      pairs.forEach(function (p) {
        if (removed[p.key]) return;
        var v = valOrDemo(data[p.key], D.BIODATA_PLACEHOLDERS[p.key]);
        if (v.text && v.text.trim()) {
          out.push({ key: p.key, label: p.label, text: v.text, isDemo: v.isDemo, bold: Boolean(p.bold) });
        }
      });
      (data.customFields || []).forEach(function (cf) {
        if (cf.section === sectionName && cf.value && cf.value.trim()) {
          out.push({ key: cf.id, label: cf.label, text: cf.value, isDemo: false, bold: false });
        }
      });
      return out;
    }

    var personalItems = buildItems(
      [
        { key: 'fullName', label: labels.fullName, bold: true },
        { key: 'dob', label: labels.dob },
        { key: 'birthTime', label: labels.birthTime },
        { key: 'birthPlace', label: labels.birthPlace },
        { key: 'rashiGothra', label: labels.rashiGothra },
        { key: 'height', label: labels.height },
        { key: 'complexion', label: labels.complexion },
        { key: 'bloodGroup', label: labels.bloodGroup },
        { key: 'manglik', label: labels.manglik },
        { key: 'diet', label: labels.diet },
        { key: 'religionCaste', label: labels.religionCaste },
        { key: 'hobbies', label: labels.hobbies },
        { key: 'languagesKnown', label: labels.languagesKnown }
      ],
      'personal'
    );

    var careerItems = buildItems(
      [
        { key: 'education', label: labels.education, bold: true },
        { key: 'college', label: labels.college },
        { key: 'occupation', label: labels.occupation },
        { key: 'employer', label: labels.employer },
        { key: 'workLocation', label: labels.workLocation },
        { key: 'annualIncome', label: labels.annualIncome }
      ],
      'career'
    );

    var familyItems = data.showFamilySection
      ? buildItems(
          [
            { key: 'fatherName', label: labels.fatherName },
            { key: 'motherName', label: labels.motherName },
            { key: 'siblings', label: labels.siblings },
            { key: 'familyWealth', label: labels.familyWealth },
            { key: 'nativePlace', label: labels.nativePlace }
          ],
          'family'
        )
      : [];

    var contactItems = data.showContactSection
      ? buildItems(
          [
            { key: 'contactPhone', label: labels.contactPhone },
            { key: 'parentPhone', label: labels.parentPhone },
            { key: 'address', label: labels.address },
            { key: 'email', label: labels.email }
          ],
          'contact'
        )
      : [];

    var expectationsDisplay = valOrDemo(
      data.partnerExpectations,
      D.BIODATA_PLACEHOLDERS.partnerExpectations
    );

    var bgStyle =
      variant === 'royal-maroon-gold'
        ? 'background:radial-gradient(circle at 50% 42%, #5C0A10 0%, #48050A 65%, #370206 100%);border:2px solid #340205;'
        : variant === 'midnight-teal-mandala'
          ? 'background:radial-gradient(circle at 50% 42%, #084854 0%, #05333C 65%, #032229 100%);border:2px solid #032229;'
          : variant === 'ivory-gold-scroll'
            ? 'background-color:' + template.surfaceTint + ';border:4px solid ' + borderColor + ';'
            : 'background-color:' + template.surfaceTint + ';border:' + (template.borderStyle === 'none' ? '1px solid #EBE3D5;' : '3px solid ' + borderColor + ';');

    var bodyPad =
      variant === 'royal-maroon-gold'
        ? 'padding:12px 28px;'
        : variant === 'midnight-teal-mandala'
          ? 'padding:40px 32px 32px 32px;'
          : 'padding:28px;';

    var decorHtml = '';
    if (template.backgroundImageUrl) {
      decorHtml +=
        '<img src="' + esc(template.backgroundImageUrl) + '" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;opacity:' +
        (template.isReadyMade ? '1' : '0.2') + ';">';
      if (template.isReadyMade) {
        decorHtml +=
          '<div style="position:absolute;inset:20px;border-radius:8px;background:rgba(255,255,255,0.78);pointer-events:none;"></div>';
      }
    }

    if (variant === 'blush-floral') {
      decorHtml +=
        '<div style="position:absolute;inset:10px;border:1.5px solid ' + primaryColor + ';pointer-events:none;"></div>' +
        '<div style="position:absolute;inset:14px;border:1px solid ' + primaryColor + '65;pointer-events:none;"></div>' +
        floralCornerSvg(primaryColor, 'tl') +
        floralCornerSvg(primaryColor, 'tr') +
        floralCornerSvg(primaryColor, 'bl') +
        floralCornerSvg(primaryColor, 'br');
    } else if (variant === 'ivory-gold-scroll') {
      decorHtml +=
        '<div style="position:absolute;inset:12px;border:1px solid ' + primaryColor + '55;pointer-events:none;"></div>' +
        scrollCornerSvg(primaryColor, 'tl') +
        scrollCornerSvg(primaryColor, 'tr') +
        scrollCornerSvg(primaryColor, 'bl') +
        scrollCornerSvg(primaryColor, 'br') +
        '<div style="position:absolute;left:8px;top:50%;transform:translateY(-50%) rotate(45deg);width:10px;height:10px;background:' + primaryColor + ';pointer-events:none;"></div>' +
        '<div style="position:absolute;right:8px;top:50%;transform:translateY(-50%) rotate(45deg);width:10px;height:10px;background:' + primaryColor + ';pointer-events:none;"></div>';
    } else if (variant === 'midnight-teal-mandala') {
      decorHtml +=
        '<div style="position:absolute;inset:12px;border:1px dashed ' + primaryColor + '90;pointer-events:none;"></div>' +
        mandalaCornerSvg(primaryColor, 'tl') +
        mandalaCornerSvg(primaryColor, 'tr') +
        mandalaCornerSvg(primaryColor, 'bl') +
        mandalaCornerSvg(primaryColor, 'br') +
        edgeMandalaMedallion(primaryColor, 'top') +
        edgeMandalaMedallion(primaryColor, 'bottom') +
        centerMandalaWatermark(primaryColor);
    } else if (!variant && template.borderStyle !== 'none') {
      decorHtml +=
        '<div style="position:absolute;inset:10px;border:1px solid ' + template.secondaryColor + ';pointer-events:none;"></div>';
    }

    function renderHeading(title) {
      var fontCls = isSerif ? 'font-display' : '';
      if (variant === 'royal-maroon-gold') {
        return '<h4 class="' + fontCls + '" style="font-size:13px;font-weight:700;color:' + primaryColor + ';margin:0 0 6px 0;">' + esc(title) + '</h4>';
      }
      if (variant === 'midnight-teal-mandala') {
        return '<h4 class="' + fontCls + ' text-center" style="font-size:13px;font-weight:700;color:' + primaryColor + ';margin:0 0 6px 0;">' + esc(title) + '</h4>';
      }
      if (variant === 'ivory-gold-scroll') {
        return '<h4 class="' + fontCls + ' text-center text-uppercase" style="font-size:11px;font-weight:700;letter-spacing:0.06em;color:' + primaryColor + ';margin:0 0 6px 0;">' + esc(title) + '</h4>';
      }
      return (
        '<div style="margin-bottom:6px;">' +
        '<h4 class="' + fontCls + '" style="display:inline-block;font-size:11px;font-weight:700;color:' + primaryColor + ';padding-bottom:2px;border-bottom:1px solid ' + primaryColor + '55;margin:0;">' +
        esc(title) +
        '</h4></div>'
      );
    }

    function renderRows(rows, narrow) {
      var labelSpan = narrow ? 'grid-column:span 5 / span 5;' : 'grid-column:span 4 / span 4;';
      var valSpan = narrow ? 'grid-column:span 7 / span 7;' : 'grid-column:span 8 / span 8;';
      var wrapStyle = photoCenteredTop ? 'max-width:400px;margin:0 auto;' : '';
      var html = '<div style="' + wrapStyle + '">';
      rows.forEach(function (item) {
        var valWeight = item.isDemo ? 'font-style:italic;font-weight:400;opacity:0.75;' : item.bold ? 'font-weight:700;' : 'font-weight:400;';
        var prefix = variant === 'ivory-gold-scroll' ? ': ' : '';
        html +=
          '<div class="sheet-row">' +
          '<span style="' + labelSpan + 'color:' + labelColor + ';font-weight:' + (isDark ? '600' : '500') + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(item.label) + '</span>' +
          '<span style="' + valSpan + 'color:' + textColor + ';word-break:break-word;' + valWeight + '">' + prefix + esc(item.text) + '</span>' +
          '</div>';
      });
      html += '</div>';
      return html;
    }

    function renderPhoto(centered) {
      var shapeCls =
        data.photoShape === 'circle'
          ? 'sheet-photo-circle'
          : data.photoShape === 'square'
            ? 'sheet-photo-square'
            : 'sheet-photo-rounded';
      var posCls = centered ? 'sheet-photo-center' : 'sheet-photo-right';
      var bCol = variant === 'royal-maroon-gold' ? 'rgba(255,255,255,0.78)' : template.secondaryColor;
      var bgCol = isDark ? 'rgba(255,255,255,0.08)' : '#FDFBF7';

      var inner = data.photoDataUrl
        ? '<img src="' + esc(data.photoDataUrl) + '" alt="Applicant portrait" style="width:100%;height:100%;object-fit:cover;">'
        : '<div style="text-align:center;color:' + (isDark ? 'rgba(255,255,255,0.7)' : '#737373') + ';"><div style="width:24px;height:24px;border-radius:999px;margin:0 auto 4px auto;background:' + (isDark ? 'rgba(255,255,255,0.18)' : '#EBE3D5') + ';"></div><span style="font-size:8px;text-transform:uppercase;font-weight:600;display:block;">Photo</span></div>';

      return '<div class="sheet-photo-box ' + shapeCls + ' ' + posCls + '" style="border-color:' + bCol + ';background:' + bgCol + ';">' + inner + '</div>';
    }

    var headerHtml = '';
    if (emblemGlyph || (data.invocation && data.invocation.trim()) || (data.documentTitle && data.documentTitle.trim())) {
      headerHtml += '<div class="text-center" style="margin-bottom:' + (variant === 'royal-maroon-gold' ? '10px' : '12px') + ';">';
      if (emblemGlyph) {
        headerHtml +=
          '<div style="width:28px;height:28px;margin:0 auto 4px auto;border-radius:999px;border:1px solid ' + template.secondaryColor + ';background:' + (isDark ? 'rgba(255,255,255,0.08)' : '#FFFFFF') + ';color:' + primaryColor + ';display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;">' +
          esc(emblemGlyph) +
          '</div>';
      }
      if (data.invocation && data.invocation.trim()) {
        headerHtml +=
          '<div class="' + (variant === 'royal-maroon-gold' ? 'font-display' : '') + '" style="color:' + primaryColor + ';font-weight:600;letter-spacing:0.04em;font-size:' + (variant === 'royal-maroon-gold' ? '19px' : '11px') + ';margin-bottom:2px;">' +
          esc(data.invocation) +
          '</div>';
      }
      if (data.documentTitle && data.documentTitle.trim()) {
        var titleColor = variant === 'ivory-gold-scroll' || variant === 'blush-floral' || isDark ? primaryColor : '#0D0D0D';
        headerHtml +=
          '<h3 class="' + (isSerif ? 'font-display' : '') + ' text-uppercase" style="font-size:17px;font-weight:700;letter-spacing:0.1em;color:' + titleColor + ';margin:0;">' +
          esc(data.documentTitle) +
          '</h3>';
        if (variant === 'blush-floral') {
          headerHtml += '<div style="width:96px;height:1.5px;margin:4px auto 0 auto;background:' + primaryColor + '65;"></div>';
        }
      }
      headerHtml += '</div>';
    }

    var contentHtml = headerHtml;
    if (photoCenteredTop && data.showPhoto) {
      contentHtml += renderPhoto(true);
    }

    contentHtml += '<div style="margin-bottom:12px;">';
    if (!photoCenteredTop && data.showPhoto) {
      contentHtml += renderPhoto(false);
    }
    contentHtml += renderHeading(labels.personalSection);
    contentHtml += renderRows(personalItems, !photoCenteredTop && data.showPhoto);
    contentHtml += '</div>';

    if (careerItems.length > 0) {
      contentHtml += '<div style="margin-bottom:12px;clear:both;padding-top:2px;">' + renderHeading(labels.careerSection) + renderRows(careerItems, false) + '</div>';
    }
    if (familyItems.length > 0) {
      contentHtml += '<div style="margin-bottom:12px;padding-top:2px;">' + renderHeading(labels.familySection) + renderRows(familyItems, false) + '</div>';
    }
    if (data.showPartnerExpectations && expectationsDisplay.text && expectationsDisplay.text.trim()) {
      contentHtml +=
        '<div style="margin-bottom:12px;padding-top:2px;">' +
        renderHeading(labels.expectationsSection) +
        '<p style="margin:0;color:' + textColor + ';' +
        (headingCentered ? 'text-align:center;max-width:420px;margin:0 auto;' : '') +
        (expectationsDisplay.isDemo ? 'font-style:italic;opacity:0.75;' : '') +
        '">' + esc(expectationsDisplay.text) + '</p></div>';
    }
    if (contactItems.length > 0) {
      contentHtml += '<div style="padding-top:2px;">' + renderHeading(labels.contactSection) + renderRows(contactItems, false) + '</div>';
    }
    if (variant === 'royal-maroon-gold') {
      contentHtml +=
        '<div style="display:flex;align-items:center;justify-content:center;gap:8px;padding-top:18px;opacity:0.8;">' +
        '<span style="height:1px;width:78px;background:' + primaryColor + ';"></span>' +
        '<span style="width:6px;height:6px;transform:rotate(45deg);background:' + primaryColor + ';"></span>' +
        '<span style="height:1px;width:78px;background:' + primaryColor + ';"></span>' +
        '</div>';
    }

    var padExtra = variant === 'blush-floral' || variant === 'ivory-gold-scroll' ? 'padding:4px 8px 0 8px;' : '';

    return (
      '<div class="biodata-sheet" style="' + bgStyle + '">' +
      (variant === 'royal-maroon-gold' ? scallopedGoldBand(primaryColor, false, uid) : '') +
      '<div class="biodata-sheet-body" style="' + bodyPad + '">' +
      decorHtml +
      '<div class="biodata-sheet-content" style="' + padExtra + '">' +
      contentHtml +
      '</div></div>' +
      (variant === 'royal-maroon-gold' ? scallopedGoldBand(primaryColor, true, uid) : '') +
      '</div>'
    );
  }

  global.VivahSheet = {
    renderSheetHtml: renderSheetHtml,
    escapeHtml: esc
  };
})(window);
