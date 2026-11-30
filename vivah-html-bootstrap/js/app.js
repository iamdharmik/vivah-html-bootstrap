(function () {
  'use strict';

  var D = window.VIVAH_DATA;
  var Sheet = window.VivahSheet;
  var Exporter = window.VivahExport;

  var DB_STORAGE_KEY = 'vivah_local_biodatas_v1';
  var CUSTOM_TPL_KEY = 'vivah_custom_templates_v1';
  var HIDDEN_TPL_KEY = 'vivah_hidden_builtins_v1';
  var RECENT_PASSES_KEY = 'vivah_recent_pass_codes';
  var ADMIN_PIN = 'vivah2026';

  var state = {
    biodata: JSON.parse(JSON.stringify(D.DEFAULT_BIODATA)),
    activeTab: 'design',
    filterCategory: 'all',
    activeRecord: null,
    customTemplates: [],
    hiddenBuiltInIds: [],
    adminVerified: false,
    adminUploadImage: '',
    adminUploadName: '',
    adminUploadPublic: false
  };

  var previewModalInstance = null;
  var existingModalInstance = null;
  var adminModalInstance = null;

  function loadStoredState() {
    try {
      var ct = localStorage.getItem(CUSTOM_TPL_KEY);
      if (ct) state.customTemplates = JSON.parse(ct) || [];
      var hb = localStorage.getItem(HIDDEN_TPL_KEY);
      if (hb) state.hiddenBuiltInIds = JSON.parse(hb) || [];
    } catch (e) {}
  }

  function getDbRecords() {
    try {
      var raw = localStorage.getItem(DB_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveDbRecords(records) {
    try {
      localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(records));
    } catch (e) {}
  }

  function getRecentPasses() {
    try {
      var raw = localStorage.getItem(RECENT_PASSES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function rememberPassCode(code) {
    var list = [code].concat(getRecentPasses().filter(function (c) { return c !== code; })).slice(0, 6);
    try {
      localStorage.setItem(RECENT_PASSES_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function getPublicTemplates() {
    var visibleBuiltIn = D.TEMPLATES.filter(function (t) {
      return state.hiddenBuiltInIds.indexOf(t.id) === -1;
    });
    var publicCustom = state.customTemplates.filter(function (t) {
      return t.isPublic === true;
    });
    return publicCustom.concat(visibleBuiltIn);
  }

  function getBuilderTemplates() {
    var pub = getPublicTemplates();
    var extra = state.customTemplates.filter(function (ct) {
      return !pub.some(function (pt) { return pt.id === ct.id; });
    });
    return extra.concat(pub);
  }

  function buildShowcaseSample(templateId, templates) {
    var tpl = D.getTemplateById(templateId, templates);
    var base = Object.assign({}, D.DEFAULT_BIODATA, {
      templateId: tpl.id,
      emblem: tpl.defaultEmblem,
      invocation: tpl.defaultInvocation,
      documentTitle: tpl.defaultTitle,
      photoShape: tpl.defaultPhotoShape || 'square',
      showPhoto: true,
      showFamilySection: true,
      showPartnerExpectations: false,
      showContactSection: true,
      removedFields: ['bloodGroup', 'manglik', 'diet', 'hobbies', 'languagesKnown', 'college', 'employer', 'workLocation', 'familyWealth', 'nativePlace', 'parentPhone', 'email']
    });

    if (templateId === 'blush-floral') {
      return Object.assign(base, {
        photoDataUrl: D.SHOWCASE_PORTRAITS['blush-floral'],
        fullName: 'Rahul Laxmikant Sharma',
        dob: '14 Apr 2001',
        birthTime: '09:15 AM',
        birthPlace: 'Kalyani, Nadia, WB',
        rashiGothra: 'Dhanu / Bhardwaj',
        height: '5 ft 6 in',
        complexion: 'Fair',
        religionCaste: 'Hindu / Rajput',
        education: 'BBA.LLB (Hons)',
        occupation: 'Corporate Lawyer',
        annualIncome: '₹ 24 LPA',
        fatherName: 'Suresh Sharma (Govt. Officer)',
        motherName: 'Sunita Sharma (Teacher)',
        siblings: '1 Brother, 1 Sister',
        contactPhone: '+91 98765 43210',
        address: 'Gangakhed, Nagpur, MP'
      });
    }

    if (templateId === 'ivory-gold-scroll') {
      return Object.assign(base, {
        photoDataUrl: D.SHOWCASE_PORTRAITS['ivory-gold-scroll'],
        fullName: 'Aditi Anil Rao',
        dob: '03 October 1996',
        birthTime: '09:53 AM',
        birthPlace: 'Mumbai, Maharashtra',
        rashiGothra: 'Vrishabh / Kashyap',
        height: '5 ft 3 in',
        complexion: 'Fair',
        religionCaste: 'Hindu / Maratha',
        education: 'B. Pharmacy',
        occupation: 'Astra Pharma, Mumbai',
        annualIncome: '₹ 16 LPA',
        fatherName: 'Anil Keshav Rao (Business)',
        motherName: 'Vidhya Anil Rao (Homemaker)',
        siblings: '1 Sister, 1 Brother (Married)',
        contactPhone: '+91 98765 48521',
        address: 'Sai Colony, Mumbai'
      });
    }

    if (templateId === 'midnight-teal-mandala') {
      return Object.assign(base, {
        photoDataUrl: D.SHOWCASE_PORTRAITS['midnight-teal-mandala'],
        fullName: 'Krishna Singhania',
        dob: 'April 3, 1995',
        birthTime: '10:10 AM',
        birthPlace: 'Ahmedabad, Gujarat',
        rashiGothra: 'Patel / Kashyap',
        height: '5 ft 11 in',
        complexion: 'Very Fair',
        religionCaste: 'Hindu / Patel',
        education: 'MBA, IIM Ahmedabad',
        occupation: 'Diamond Merchant',
        annualIncome: '75 Lacs',
        fatherName: 'Devdutt Singhania (Businessman)',
        motherName: 'Devki Singhania (Homemaker)',
        siblings: '1 Younger Sister',
        contactPhone: '+91 98765 00001',
        address: 'Ahmedabad, Gujarat'
      });
    }

    return Object.assign(base, {
      photoDataUrl: D.SHOWCASE_PORTRAITS['royal-maroon-gold'],
      fullName: 'Krishna Singhania',
      dob: 'April 3, 1995',
      birthTime: '10:10 AM',
      birthPlace: 'Ahmedabad, Gujarat',
      rashiGothra: 'Patel / Kashyap',
      height: '5 ft 11 in',
      complexion: 'Very Fair',
      religionCaste: 'Hindu / Patel',
      education: 'MBA, IIM Ahmedabad',
      occupation: 'Diamond Merchant',
      annualIncome: '75 Lacs',
      fatherName: 'Devdutt Singhania (Businessman)',
      motherName: 'Devki Singhania (Homemaker)',
      siblings: '1 Younger Sister',
      contactPhone: '+91 98765 00001',
      address: 'Ahmedabad, Gujarat'
    });
  }

  function selectTemplate(id) {
    var list = getBuilderTemplates();
    var tpl = D.getTemplateById(id, list);
    state.biodata.templateId = tpl.id;
    state.biodata.emblem = tpl.defaultEmblem;
    state.biodata.invocation = tpl.defaultInvocation;
    state.biodata.documentTitle = tpl.defaultTitle;
    state.biodata.photoShape = tpl.defaultPhotoShape || state.biodata.photoShape;
    state.biodata.accentColorOverride = '';
    renderShowcase();
    renderBuilderTab();
    renderLiveSheet();
  }

  function renderShowcase() {
    var filterBar = document.getElementById('templateFilterBar');
    var grid = document.getElementById('templateShowcaseGrid');
    var filters = [
      { id: 'all', label: 'All Themes' },
      { id: 'traditional', label: 'Traditional' },
      { id: 'royal', label: 'Royal' },
      { id: 'modern', label: 'Elegant Ivory' }
    ];

    filterBar.innerHTML = filters
      .map(function (f) {
        return (
          '<button type="button" class="filter-pill ' +
          (state.filterCategory === f.id ? 'active' : '') +
          '" data-cat="' + f.id + '">' + f.label + '</button>'
        );
      })
      .join('');

    filterBar.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.filterCategory = btn.getAttribute('data-cat');
        renderShowcase();
      });
    });

    var publicList = getPublicTemplates();
    var filtered =
      state.filterCategory === 'all'
        ? publicList
        : publicList.filter(function (t) { return t.category === state.filterCategory; });

    grid.innerHTML = filtered
      .map(function (tpl, idx) {
        var selected = state.biodata.templateId === tpl.id;
        var isDark = Boolean(tpl.isDarkTheme);
        var sampleData = buildShowcaseSample(tpl.id, publicList);
        var miniHtml = Sheet.renderSheetHtml(sampleData, publicList, 'sc' + idx);
        var bgArea = isDark ? tpl.surfaceTint + '18' : tpl.primaryColor + '0D';

        return (
          '<div class="col-md-6 col-xl-3">' +
          '<div class="template-card ' + (selected ? 'selected' : '') + '">' +
          '<div class="p-3 d-flex justify-content-center" style="background:' + bgArea + ';">' +
          '<div class="showcase-frame"><div class="showcase-scaled-inner">' + miniHtml + '</div></div>' +
          '</div>' +
          '<div class="p-3 bg-white border-top d-flex flex-column flex-grow-1 justify-content-between gap-3">' +
          '<div>' +
          '<div class="d-flex justify-content-between align-items-baseline gap-2">' +
          '<h3 class="font-display fw-bold fs-6 text-dark mb-0">' + Sheet.escapeHtml(tpl.name) + '</h3>' +
          '<span style="font-size:11px;font-weight:600;color:' + (isDark ? '#AA7C11' : tpl.primaryColor) + ';">' + Sheet.escapeHtml(tpl.badge) + '</span>' +
          '</div>' +
          '<p class="text-secondary mt-1 mb-0" style="font-size:12px;line-height:1.45;">' + Sheet.escapeHtml(tpl.description) + '</p>' +
          '</div>' +
          '<button type="button" class="btn w-100 rounded-3 py-2 text-uppercase fw-semibold js-select-tpl ' +
          (selected ? 'btn-dark text-warning' : 'btn-gold-gradient') +
          '" style="font-size:11px;letter-spacing:0.06em;" data-tpl-id="' + Sheet.escapeHtml(tpl.id) + '">' +
          (selected ? '✓ Selected in Builder' : 'Use This Template') +
          '</button>' +
          '</div></div></div>'
        );
      })
      .join('');

    grid.querySelectorAll('.js-select-tpl').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectTemplate(btn.getAttribute('data-tpl-id'));
        var builderEl = document.getElementById('builder');
        if (builderEl) builderEl.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function renderLiveSheet() {
    var container = document.getElementById('liveSheetContainer');
    container.innerHTML = Sheet.renderSheetHtml(state.biodata, getBuilderTemplates(), 'live');
  }

  function updateField(key, val) {
    state.biodata[key] = val;
    if (key === 'fullName' && val.trim()) {
      var n = document.getElementById('validationNotice');
      if (n) n.classList.add('d-none');
    }
    renderLiveSheet();
  }

  function removeDetailField(key) {
    if (state.biodata.removedFields.indexOf(key) === -1) {
      state.biodata.removedFields.push(key);
      renderBuilderTab();
      renderLiveSheet();
    }
  }

  function restoreDetailField(key) {
    state.biodata.removedFields = state.biodata.removedFields.filter(function (k) { return k !== key; });
    renderBuilderTab();
    renderLiveSheet();
  }

  function renderRemovableFieldsHtml(defs) {
    var removed = state.biodata.removedFields || [];
    var html = '';
    defs.forEach(function (def) {
      if (removed.indexOf(def.key) !== -1) return;
      var colCls = def.spanTwo ? 'col-12' : 'col-sm-6';
      html +=
        '<div class="' + colCls + '">' +
        '<div class="d-flex justify-content-between align-items-center mb-1">' +
        '<label class="small fw-semibold text-secondary">' + Sheet.escapeHtml(def.label) + '</label>' +
        '<button type="button" class="btn btn-link btn-sm p-0 text-decoration-none js-remove-field" data-key="' + def.key + '" style="font-size:11px;color:#800020;">✕ Remove</button>' +
        '</div>' +
        '<input type="' + (def.type || 'text') + '" class="form-control form-control-vivah js-field-input" data-key="' + def.key + '" value="' + Sheet.escapeHtml(state.biodata[def.key] || '') + '" placeholder="' + Sheet.escapeHtml(D.BIODATA_PLACEHOLDERS[def.key] || '') + '">' +
        '</div>';
    });
    return html;
  }

  function renderRestoreBarHtml(defs) {
    var removed = state.biodata.removedFields || [];
    var hidden = defs.filter(function (d) { return removed.indexOf(d.key) !== -1; });
    if (hidden.length === 0) return '';
    return (
      '<div class="pt-3 mt-3 border-top">' +
      '<p class="fw-semibold text-secondary mb-2" style="font-size:11px;">Removed Details (click to restore):</p>' +
      '<div class="d-flex flex-wrap gap-1">' +
      hidden.map(function (h) {
        return '<button type="button" class="btn btn-sm btn-outline-warning text-dark js-restore-field" data-key="' + h.key + '" style="font-size:11px;">+ ' + Sheet.escapeHtml(h.label) + '</button>';
      }).join('') +
      '</div></div>'
    );
  }

  function renderCustomFieldsList() {
    var listEl = document.getElementById('customFieldList');
    var items = state.biodata.customFields || [];
    listEl.innerHTML = items
      .map(function (cf) {
        return (
          '<div class="d-flex justify-content-between align-items-center px-3 py-1 rounded-3 border bg-light small">' +
          '<span><strong>' + Sheet.escapeHtml(cf.label) + ':</strong> ' + Sheet.escapeHtml(cf.value) + '</span>' +
          '<button type="button" class="btn btn-link btn-sm text-danger p-0 js-del-custom" data-id="' + cf.id + '">Delete</button>' +
          '</div>'
        );
      })
      .join('');
    listEl.querySelectorAll('.js-del-custom').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-id');
        state.biodata.customFields = state.biodata.customFields.filter(function (c) { return c.id !== id; });
        renderCustomFieldsList();
        renderLiveSheet();
      });
    });
  }

  function renderBuilderTab() {
    var body = document.getElementById('builderTabBody');
    var cfPanel = document.getElementById('customFieldPanel');
    var cfTitle = document.getElementById('customFieldTitle');
    var labels = D.LANGUAGE_LABELS[state.biodata.language] || D.LANGUAGE_LABELS.en;

    document.querySelectorAll('#builderTabs .builder-tab-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === state.activeTab);
    });

    if (state.activeTab === 'design') {
      cfPanel.classList.add('d-none');

      var swatchesHtml = D.ACCENT_COLOR_SWATCHES.map(function (sw) {
        var active = state.biodata.accentColorOverride === sw.value;
        var bg = sw.value || 'linear-gradient(135deg, #D4AF37, #800020)';
        return '<button type="button" title="' + sw.label + '" class="swatch-dot ' + (active ? 'active' : '') + ' js-swatch" data-val="' + sw.value + '" style="background:' + bg + ';"></button>';
      }).join('');

      var emblems = [
        { id: 'ganesha', label: 'श्री (Shree)' },
        { id: 'om', label: 'ॐ (Om)' },
        { id: 'swastik', label: '卐 (Swastik)' },
        { id: 'floral', label: '✿ (Floral)' },
        { id: 'none', label: 'None' }
      ];
      var emblemHtml = emblems.map(function (em) {
        return '<button type="button" class="choice-chip ' + (state.biodata.emblem === em.id ? 'active' : '') + ' js-emblem" data-val="' + em.id + '">' + em.label + '</button>';
      }).join('');

      var invPresetsHtml = D.INVOCATION_PRESETS.map(function (pr) {
        return '<button type="button" class="btn btn-sm btn-outline-secondary js-inv-preset" data-val="' + Sheet.escapeHtml(pr) + '" style="font-size:11px;">' + (pr ? Sheet.escapeHtml(pr) : 'None') + '</button>';
      }).join('');

      var shapes = [
        { id: 'rounded', label: 'Rounded' },
        { id: 'circle', label: 'Circle' },
        { id: 'square', label: 'Square' }
      ];
      var shapesHtml = shapes.map(function (sh) {
        return '<button type="button" class="choice-chip ' + (state.biodata.photoShape === sh.id ? 'active' : '') + ' js-shape" data-val="' + sh.id + '">' + sh.label + '</button>';
      }).join('');

      body.innerHTML =
        '<div class="vstack gap-4">' +
        '<div class="row g-3">' +
        '<div class="col-sm-6">' +
        '<label class="small fw-semibold text-secondary d-block mb-2">Accent Color</label>' +
        '<div class="d-flex flex-wrap gap-2">' + swatchesHtml + '</div>' +
        '</div>' +
        '<div class="col-sm-6">' +
        '<label class="small fw-semibold text-secondary d-block mb-2">Typography Style</label>' +
        '<div class="d-flex gap-2">' +
        '<button type="button" class="choice-chip flex-fill js-font ' + (state.biodata.fontStyle === 'serif' ? 'active' : '') + '" data-val="serif">Royal Serif</button>' +
        '<button type="button" class="choice-chip flex-fill js-font ' + (state.biodata.fontStyle === 'sans' ? 'active' : '') + '" data-val="sans">Modern Sans</button>' +
        '</div></div></div>' +

        '<div class="row g-3">' +
        '<div class="col-sm-6">' +
        '<label class="small fw-semibold text-secondary mb-1">Section Headings Language</label>' +
        '<select id="langSelect" class="form-select form-select-vivah">' +
        '<option value="en"' + (state.biodata.language === 'en' ? ' selected' : '') + '>English</option>' +
        '<option value="hi"' + (state.biodata.language === 'hi' ? ' selected' : '') + '>हिन्दी (Hindi)</option>' +
        '<option value="gu"' + (state.biodata.language === 'gu' ? ' selected' : '') + '>ગુજરાતી (Gujarati)</option>' +
        '<option value="mr"' + (state.biodata.language === 'mr' ? ' selected' : '') + '>मराठी (Marathi)</option>' +
        '</select></div>' +
        '<div class="col-sm-6">' +
        '<label class="small fw-semibold text-secondary mb-1">Document Heading</label>' +
        '<input type="text" id="docTitleInput" class="form-control form-control-vivah" value="' + Sheet.escapeHtml(state.biodata.documentTitle || '') + '" placeholder="BIODATA">' +
        '</div></div>' +

        '<div><label class="small fw-semibold text-secondary d-block mb-2">Header Emblem</label>' +
        '<div class="d-flex flex-wrap gap-2">' + emblemHtml + '</div></div>' +

        '<div><label class="small fw-semibold text-secondary mb-1">Auspicious Top Invocation (Optional)</label>' +
        '<input type="text" id="invocationInput" class="form-control form-control-vivah mb-2" value="' + Sheet.escapeHtml(state.biodata.invocation || '') + '" placeholder="e.g. ॥ श्री गणेशाय नमः ॥">' +
        '<div class="d-flex flex-wrap gap-1">' + invPresetsHtml + '</div></div>' +

        '<div class="p-3 rounded-3 border bg-light">' +
        '<div class="d-flex justify-content-between align-items-center mb-3">' +
        '<div><div class="small fw-semibold text-dark">Profile Photograph</div><div class="text-muted" style="font-size:11px;">Upload portrait & choose frame shape</div></div>' +
        '<label class="small fw-medium d-flex align-items-center gap-2"><input type="checkbox" id="chkShowPhoto"' + (state.biodata.showPhoto ? ' checked' : '') + '> Show Photo</label>' +
        '</div>' +
        '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2">' +
        '<div class="d-flex gap-2">' +
        '<label class="btn btn-dark btn-sm text-warning fw-semibold px-3 py-2 mb-0">' +
        (state.biodata.photoDataUrl ? 'Change Photo' : 'Upload Photo') +
        '<input type="file" id="photoUploadInput" accept="image/*" class="d-none">' +
        '</label>' +
        (state.biodata.photoDataUrl ? '<button type="button" id="btnRemovePhoto" class="btn btn-sm btn-outline-danger">Remove</button>' : '') +
        '</div>' +
        '<div class="d-flex gap-1">' + shapesHtml + '</div>' +
        '</div></div></div>';

      body.querySelectorAll('.js-swatch').forEach(function (el) {
        el.addEventListener('click', function () {
          updateField('accentColorOverride', el.getAttribute('data-val'));
          renderBuilderTab();
        });
      });
      body.querySelectorAll('.js-font').forEach(function (el) {
        el.addEventListener('click', function () {
          updateField('fontStyle', el.getAttribute('data-val'));
          renderBuilderTab();
        });
      });
      document.getElementById('langSelect').addEventListener('change', function (e) {
        updateField('language', e.target.value);
      });
      document.getElementById('docTitleInput').addEventListener('input', function (e) {
        updateField('documentTitle', e.target.value);
      });
      body.querySelectorAll('.js-emblem').forEach(function (el) {
        el.addEventListener('click', function () {
          updateField('emblem', el.getAttribute('data-val'));
          renderBuilderTab();
        });
      });
      document.getElementById('invocationInput').addEventListener('input', function (e) {
        updateField('invocation', e.target.value);
      });
      body.querySelectorAll('.js-inv-preset').forEach(function (el) {
        el.addEventListener('click', function () {
          updateField('invocation', el.getAttribute('data-val'));
          document.getElementById('invocationInput').value = state.biodata.invocation;
        });
      });
      document.getElementById('chkShowPhoto').addEventListener('change', function (e) {
        updateField('showPhoto', e.target.checked);
      });
      body.querySelectorAll('.js-shape').forEach(function (el) {
        el.addEventListener('click', function () {
          updateField('photoShape', el.getAttribute('data-val'));
          renderBuilderTab();
        });
      });
      document.getElementById('photoUploadInput').addEventListener('change', function (e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          var img = new Image();
          img.onload = function () {
            var maxDim = 640;
            var scale = Math.min(1, maxDim / Math.max(img.width, img.height));
            var c = document.createElement('canvas');
            c.width = Math.round(img.width * scale);
            c.height = Math.round(img.height * scale);
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            state.biodata.photoDataUrl = c.toDataURL('image/jpeg', 0.85);
            state.biodata.showPhoto = true;
            renderBuilderTab();
            renderLiveSheet();
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
      var btnRmPhoto = document.getElementById('btnRemovePhoto');
      if (btnRmPhoto) {
        btnRmPhoto.addEventListener('click', function () {
          updateField('photoDataUrl', '');
          renderBuilderTab();
        });
      }
      return;
    }

    cfPanel.classList.remove('d-none');
    cfTitle.textContent =
      'Add Custom Field to ' +
      (state.activeTab === 'personal' ? 'Personal' : state.activeTab === 'career' ? 'Career' : 'Family');
    renderCustomFieldsList();

    if (state.activeTab === 'personal') {
      var personalDefs = [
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
      ];
      body.innerHTML =
        '<div class="row g-3">' +
        '<div class="col-12">' +
        '<label class="small fw-semibold text-secondary mb-1">' + Sheet.escapeHtml(labels.fullName) + ' *</label>' +
        '<input type="text" class="form-control form-control-vivah js-field-input" data-key="fullName" value="' + Sheet.escapeHtml(state.biodata.fullName || '') + '" placeholder="' + Sheet.escapeHtml(D.BIODATA_PLACEHOLDERS.fullName) + '">' +
        '</div>' +
        renderRemovableFieldsHtml(personalDefs) +
        '</div>' +
        renderRestoreBarHtml(personalDefs);
    } else if (state.activeTab === 'career') {
      var careerDefs = [
        { key: 'education', label: labels.education },
        { key: 'college', label: labels.college },
        { key: 'occupation', label: labels.occupation, spanTwo: true },
        { key: 'employer', label: labels.employer },
        { key: 'workLocation', label: labels.workLocation },
        { key: 'annualIncome', label: labels.annualIncome, spanTwo: true }
      ];
      body.innerHTML =
        '<div class="row g-3">' + renderRemovableFieldsHtml(careerDefs) + '</div>' + renderRestoreBarHtml(careerDefs);
    } else if (state.activeTab === 'family') {
      var familyDefs = [
        { key: 'fatherName', label: labels.fatherName, spanTwo: true },
        { key: 'motherName', label: labels.motherName, spanTwo: true },
        { key: 'siblings', label: labels.siblings },
        { key: 'nativePlace', label: labels.nativePlace },
        { key: 'familyWealth', label: labels.familyWealth, spanTwo: true }
      ];
      var contactDefs = [
        { key: 'contactPhone', label: labels.contactPhone },
        { key: 'parentPhone', label: labels.parentPhone },
        { key: 'address', label: labels.address, spanTwo: true },
        { key: 'email', label: labels.email, spanTwo: true, type: 'email' }
      ];

      body.innerHTML =
        '<div class="vstack gap-4">' +
        '<div>' +
        '<div class="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">' +
        '<span class="small fw-bold text-uppercase">' + Sheet.escapeHtml(labels.familySection) + '</span>' +
        '<label class="small text-secondary"><input type="checkbox" id="chkFamily"' + (state.biodata.showFamilySection ? ' checked' : '') + '> Include Section</label>' +
        '</div>' +
        (state.biodata.showFamilySection ? '<div class="row g-3">' + renderRemovableFieldsHtml(familyDefs) + '</div>' + renderRestoreBarHtml(familyDefs) : '') +
        '</div>' +

        '<div>' +
        '<div class="d-flex justify-content-between align-items-center border-bottom pb-2 mb-2">' +
        '<span class="small fw-bold text-uppercase">' + Sheet.escapeHtml(labels.expectationsSection) + '</span>' +
        '<label class="small text-secondary"><input type="checkbox" id="chkExpect"' + (state.biodata.showPartnerExpectations ? ' checked' : '') + '> Include Section</label>' +
        '</div>' +
        (state.biodata.showPartnerExpectations
          ? '<textarea id="txtExpect" rows="2" class="form-control form-control-vivah" placeholder="' + Sheet.escapeHtml(D.BIODATA_PLACEHOLDERS.partnerExpectations) + '">' + Sheet.escapeHtml(state.biodata.partnerExpectations || '') + '</textarea>'
          : '') +
        '</div>' +

        '<div>' +
        '<div class="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">' +
        '<span class="small fw-bold text-uppercase">' + Sheet.escapeHtml(labels.contactSection) + '</span>' +
        '<label class="small text-secondary"><input type="checkbox" id="chkContact"' + (state.biodata.showContactSection ? ' checked' : '') + '> Include Section</label>' +
        '</div>' +
        (state.biodata.showContactSection ? '<div class="row g-3">' + renderRemovableFieldsHtml(contactDefs) + '</div>' + renderRestoreBarHtml(contactDefs) : '') +
        '</div></div>';

      document.getElementById('chkFamily').addEventListener('change', function (e) {
        state.biodata.showFamilySection = e.target.checked;
        renderBuilderTab();
        renderLiveSheet();
      });
      document.getElementById('chkExpect').addEventListener('change', function (e) {
        state.biodata.showPartnerExpectations = e.target.checked;
        renderBuilderTab();
        renderLiveSheet();
      });
      document.getElementById('chkContact').addEventListener('change', function (e) {
        state.biodata.showContactSection = e.target.checked;
        renderBuilderTab();
        renderLiveSheet();
      });
      var txtExpect = document.getElementById('txtExpect');
      if (txtExpect) {
        txtExpect.addEventListener('input', function (e) {
          updateField('partnerExpectations', e.target.value);
        });
      }
    }

    body.querySelectorAll('.js-field-input').forEach(function (inp) {
      inp.addEventListener('input', function () {
        updateField(inp.getAttribute('data-key'), inp.value);
      });
    });
    body.querySelectorAll('.js-remove-field').forEach(function (btn) {
      btn.addEventListener('click', function () {
        removeDetailField(btn.getAttribute('data-key'));
      });
    });
    body.querySelectorAll('.js-restore-field').forEach(function (btn) {
      btn.addEventListener('click', function () {
        restoreDetailField(btn.getAttribute('data-key'));
      });
    });
  }

  function renderActiveBanner() {
    var banner = document.getElementById('activeRecordBanner');
    var textEl = document.getElementById('activeRecordBannerText');
    if (state.activeRecord) {
      banner.classList.remove('d-none');
      banner.classList.add('d-flex');
      textEl.innerHTML =
        '<strong style="color:#F4E0A5;">Saved Biodata · Pass ' +
        Sheet.escapeHtml(state.activeRecord.passCode) +
        '</strong> — Edit any details below and click Preview Complete Biodata & Download to save & export.';
    } else {
      banner.classList.add('d-none');
      banner.classList.remove('d-flex');
    }
  }

  function saveCurrentBiodataLocally() {
    var db = getDbRecords();
    var now = new Date().toISOString();
    var existingCode = state.activeRecord && state.activeRecord.passCode;
    if (existingCode && db[existingCode]) {
      var updated = Object.assign({}, db[existingCode], {
        updatedAt: now,
        biodata: JSON.parse(JSON.stringify(state.biodata)),
        history: [{ timestamp: now, action: 'edited_and_downloaded', note: 'Updated & downloaded biodata' }].concat(db[existingCode].history || []).slice(0, 20)
      });
      db[existingCode] = updated;
      saveDbRecords(db);
      state.activeRecord = updated;
      rememberPassCode(existingCode);
      return updated;
    }

    var randomHex = Math.floor(100000 + Math.random() * 899999).toString(16).toUpperCase().slice(0, 6);
    var passCode = 'VVH-' + randomHex;
    var record = {
      passCode: passCode,
      createdAt: now,
      updatedAt: now,
      biodata: JSON.parse(JSON.stringify(state.biodata)),
      history: [{ timestamp: now, action: 'created', note: 'Created & downloaded biodata' }]
    };
    db[passCode] = record;
    saveDbRecords(db);
    state.activeRecord = record;
    rememberPassCode(passCode);
    renderActiveBanner();
    return record;
  }

  function renderStaticSections() {
    var tGrid = document.getElementById('testimonialsGrid');
    tGrid.innerHTML = D.TESTIMONIALS.map(function (item) {
      return (
        '<div class="col-md-6 col-lg-3"><div class="testimonial-card">' +
        '<div><div class="mb-2" style="color:#D4AF37;font-size:13px;">★★★★★</div>' +
        '<p class="small text-dark mb-4" style="line-height:1.55;">"' + Sheet.escapeHtml(item.quote) + '"</p></div>' +
        '<div class="pt-3 border-top">' +
        '<div class="font-display fw-bold small text-dark">' + Sheet.escapeHtml(item.name) + '</div>' +
        '<div class="text-muted" style="font-size:11px;">' + Sheet.escapeHtml(item.role) + ' · ' + Sheet.escapeHtml(item.location) + '</div>' +
        '</div></div></div>'
      );
    }).join('');

    var faqEl = document.getElementById('faqAccordion');
    faqEl.innerHTML = D.FAQS.map(function (item, idx) {
      return (
        '<div class="accordion-item">' +
        '<h2 class="accordion-header">' +
        '<button class="accordion-button ' + (idx === 0 ? '' : 'collapsed') + '" type="button" data-bs-toggle="collapse" data-bs-target="#faqCol' + idx + '">' +
        Sheet.escapeHtml(item.q) +
        '</button></h2>' +
        '<div id="faqCol' + idx + '" class="accordion-collapse collapse ' + (idx === 0 ? 'show' : '') + '" data-bs-parent="#faqAccordion">' +
        '<div class="accordion-body small text-secondary">' + Sheet.escapeHtml(item.a) + '</div>' +
        '</div></div>'
      );
    }).join('');
  }

  function openExistingModal() {
    var recentBar = document.getElementById('recentPassesBar');
    var recentBtns = document.getElementById('recentPassButtons');
    var passes = getRecentPasses();
    if (passes.length > 0) {
      recentBar.classList.remove('d-none');
      recentBtns.innerHTML = passes
        .map(function (p) {
          return '<button type="button" class="btn btn-sm btn-outline-warning text-dark font-monospace js-recent-pass" data-code="' + p + '">' + p + '</button>';
        })
        .join('');
      recentBtns.querySelectorAll('.js-recent-pass').forEach(function (b) {
        b.addEventListener('click', function () {
          document.getElementById('lookupQuery').value = b.getAttribute('data-code');
          runLookup(b.getAttribute('data-code'));
        });
      });
    } else {
      recentBar.classList.add('d-none');
    }
    document.getElementById('lookupResults').innerHTML = '';
    document.getElementById('lookupError').classList.add('d-none');
    existingModalInstance.show();
  }

  function runLookup(queryStr) {
    var q = String(queryStr || '').trim();
    var errEl = document.getElementById('lookupError');
    var resEl = document.getElementById('lookupResults');
    errEl.classList.add('d-none');
    if (!q) {
      errEl.textContent = 'Please enter a Pass Code or phone number.';
      errEl.classList.remove('d-none');
      return;
    }

    var db = getDbRecords();
    var upper = q.toUpperCase();
    var digits = q.replace(/\D/g, '');
    var matches = Object.keys(db)
      .map(function (k) { return db[k]; })
      .filter(function (rec) {
        if (rec.passCode === upper) return true;
        if (digits.length >= 6) {
          var p1 = (rec.biodata.contactPhone || '').replace(/\D/g, '');
          var p2 = (rec.biodata.parentPhone || '').replace(/\D/g, '');
          return (p1 && p1.indexOf(digits) !== -1) || (p2 && p2.indexOf(digits) !== -1);
        }
        return false;
      });

    if (matches.length === 0) {
      resEl.innerHTML = '';
      errEl.textContent = 'No saved biodata found for that Pass Code or phone number.';
      errEl.classList.remove('d-none');
      return;
    }

    resEl.innerHTML = matches
      .map(function (rec) {
        return (
          '<div class="p-3 bg-white rounded-3 border border-warning-subtle d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">' +
          '<div>' +
          '<div class="fw-bold font-display text-dark">' + Sheet.escapeHtml(rec.biodata.fullName || 'Unnamed') + '</div>' +
          '<div class="small text-secondary">Pass Code: <strong class="font-monospace">' + Sheet.escapeHtml(rec.passCode) + '</strong> · Updated ' + new Date(rec.updatedAt).toLocaleDateString() + '</div>' +
          '</div>' +
          '<button type="button" class="btn btn-gold-gradient btn-sm px-3 py-2 text-uppercase js-load-rec" data-code="' + Sheet.escapeHtml(rec.passCode) + '">Load into Builder</button>' +
          '</div>'
        );
      })
      .join('');

    resEl.querySelectorAll('.js-load-rec').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var code = btn.getAttribute('data-code');
        var record = getDbRecords()[code];
        if (!record) return;
        state.activeRecord = record;
        state.biodata = Object.assign({}, D.DEFAULT_BIODATA, record.biodata);
        rememberPassCode(record.passCode);
        existingModalInstance.hide();
        renderActiveBanner();
        renderShowcase();
        renderBuilderTab();
        renderLiveSheet();
        document.getElementById('builder').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function renderAdminStudio() {
    var body = document.getElementById('adminStudioBody');
    if (!state.adminVerified) {
      body.innerHTML =
        '<form id="adminPinForm" class="mx-auto py-4 text-center" style="max-width:340px;">' +
        '<h5 class="font-display fw-bold mb-1">Enter Admin Passcode</h5>' +
        '<p class="small text-secondary mb-3">Upload ready-made templates or hide built-in themes. (Default: vivah2026)</p>' +
        '<input type="password" id="adminPinInput" class="form-control form-control-vivah text-center mb-2" placeholder="Admin PIN" required>' +
        '<p id="adminPinErr" class="text-danger small d-none mb-2"></p>' +
        '<button type="submit" class="btn btn-dark text-warning w-100 py-2 text-uppercase fw-semibold" style="font-size:12px;">Unlock Studio</button>' +
        '</form>';
      document.getElementById('adminPinForm').addEventListener('submit', function (e) {
        e.preventDefault();
        var val = document.getElementById('adminPinInput').value;
        if (val === ADMIN_PIN) {
          state.adminVerified = true;
          renderAdminStudio();
        } else {
          var err = document.getElementById('adminPinErr');
          err.textContent = 'Invalid Admin PIN.';
          err.classList.remove('d-none');
        }
      });
      return;
    }

    var uploadedHtml = state.customTemplates.length === 0
      ? '<div class="p-3 bg-white border rounded-3 text-center small text-secondary">No templates uploaded yet.</div>'
      : state.customTemplates.map(function (tpl) {
          return (
            '<div class="p-3 bg-white border rounded-3 d-flex flex-wrap justify-content-between align-items-center gap-2">' +
            '<div class="d-flex align-items-center gap-2">' +
            (tpl.backgroundImageUrl ? '<img src="' + tpl.backgroundImageUrl + '" style="width:36px;height:48px;object-fit:cover;" class="rounded border">' : '') +
            '<div><div class="fw-bold small">' + Sheet.escapeHtml(tpl.name) + '</div>' +
            '<div style="font-size:11px;color:' + (tpl.isPublic ? '#0F5132' : '#800020') + ';">' + (tpl.isPublic ? 'Public' : 'Private (Hidden from Public)') + '</div></div>' +
            '</div>' +
            '<div class="d-flex gap-2">' +
            '<button type="button" class="btn btn-sm btn-outline-dark js-adm-use" data-id="' + tpl.id + '">Use</button>' +
            '<button type="button" class="btn btn-sm btn-outline-secondary js-adm-vis" data-id="' + tpl.id + '">' + (tpl.isPublic ? 'Make Private' : 'Make Public') + '</button>' +
            '<button type="button" class="btn btn-sm btn-outline-danger js-adm-del" data-id="' + tpl.id + '">Remove</button>' +
            '</div></div>'
          );
        }).join('');

    var builtInHtml = D.TEMPLATES.map(function (tpl) {
      var hidden = state.hiddenBuiltInIds.indexOf(tpl.id) !== -1;
      return (
        '<div class="col-sm-6"><div class="p-3 bg-white border rounded-3 d-flex justify-content-between align-items-center gap-2">' +
        '<div><div class="fw-bold small">' + Sheet.escapeHtml(tpl.name) + '</div>' +
        '<div style="font-size:11px;color:' + (hidden ? '#800020' : '#0F5132') + ';">' + (hidden ? 'Removed from Public' : 'Active Public') + '</div></div>' +
        '<button type="button" class="btn btn-sm ' + (hidden ? 'btn-outline-success' : 'btn-outline-danger') + ' js-adm-builtin" data-id="' + tpl.id + '">' + (hidden ? 'Restore' : 'Remove') + '</button>' +
        '</div></div>'
      );
    }).join('');

    body.innerHTML =
      '<div class="vstack gap-4">' +
      '<form id="adminUploadForm" class="p-3 bg-white border border-warning-subtle rounded-4 vstack gap-3">' +
      '<div class="d-flex justify-content-between align-items-center">' +
      '<h6 class="font-display fw-bold mb-0">Upload Ready-Made Template</h6>' +
      '<label class="small fw-semibold"><input type="checkbox" id="admIsPublic"' + (state.adminUploadPublic ? ' checked' : '') + '> Public (Visible)</label>' +
      '</div>' +
      '<label class="dropzone-studio d-block">' +
      '<input type="file" id="admFileInput" accept="image/*" class="d-none">' +
      (state.adminUploadImage
        ? '<img src="' + state.adminUploadImage + '" style="max-height:160px;" class="rounded border mb-2"><div class="small fw-semibold text-warning">Click to choose a different file</div>'
        : '<div class="fw-semibold small text-dark">Click to Upload Ready-Made Template</div><div class="text-muted" style="font-size:11px;">Supports PNG, JPG, WEBP portrait designs</div>') +
      '</label>' +
      '<div class="d-flex gap-2">' +
      '<input type="text" id="admTplName" class="form-control form-control-vivah" placeholder="Template Name" value="' + Sheet.escapeHtml(state.adminUploadName) + '" required>' +
      '<button type="submit" class="btn btn-dark text-warning px-4 fw-semibold text-uppercase" style="font-size:12px;">Upload</button>' +
      '</div></form>' +

      '<div><h6 class="font-display fw-bold">Uploaded Templates (' + state.customTemplates.length + ')</h6><div class="vstack gap-2">' + uploadedHtml + '</div></div>' +
      '<div class="pt-2 border-top"><h6 class="font-display fw-bold mb-2">Built-in Templates (' + D.TEMPLATES.length + ')</h6><div class="row g-2">' + builtInHtml + '</div></div>' +
      '</div>';

    document.getElementById('admIsPublic').addEventListener('change', function (e) {
      state.adminUploadPublic = e.target.checked;
    });
    document.getElementById('admTplName').addEventListener('input', function (e) {
      state.adminUploadName = e.target.value;
    });
    document.getElementById('admFileInput').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      if (!state.adminUploadName) {
        state.adminUploadName = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
      }
      var r = new FileReader();
      r.onload = function () {
        var img = new Image();
        img.onload = function () {
          var scale = Math.min(1, 1400 / img.width);
          var c = document.createElement('canvas');
          c.width = Math.round(img.width * scale);
          c.height = Math.round(img.height * scale);
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          state.adminUploadImage = c.toDataURL('image/jpeg', 0.88);
          renderAdminStudio();
        };
        img.src = r.result;
      };
      r.readAsDataURL(file);
    });
    document.getElementById('adminUploadForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!state.adminUploadImage || !state.adminUploadName.trim()) return;
      var newTpl = {
        id: 'custom-' + Date.now(),
        name: state.adminUploadName.trim(),
        subtitle: 'Ready-Made Template',
        badge: 'Ready-Made',
        category: 'royal',
        description: 'Ready-made uploaded matrimonial biodata template.',
        primaryColor: '#800020',
        secondaryColor: '#D4AF37',
        surfaceTint: '#FFFFFF',
        borderColor: '#800020',
        defaultInvocation: '॥ श्री गणेशाय नमः ॥',
        defaultTitle: 'BIODATA',
        defaultEmblem: 'none',
        borderStyle: 'none',
        showOmWatermark: false,
        isPublic: state.adminUploadPublic,
        isCustom: true,
        isReadyMade: true,
        backgroundImageUrl: state.adminUploadImage
      };
      state.customTemplates.unshift(newTpl);
      localStorage.setItem(CUSTOM_TPL_KEY, JSON.stringify(state.customTemplates));
      state.adminUploadImage = '';
      state.adminUploadName = '';
      renderAdminStudio();
      renderShowcase();
    });

    body.querySelectorAll('.js-adm-use').forEach(function (b) {
      b.addEventListener('click', function () {
        selectTemplate(b.getAttribute('data-id'));
        adminModalInstance.hide();
        document.getElementById('builder').scrollIntoView({ behavior: 'smooth' });
      });
    });
    body.querySelectorAll('.js-adm-vis').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-id');
        state.customTemplates = state.customTemplates.map(function (t) {
          return t.id === id ? Object.assign({}, t, { isPublic: !t.isPublic }) : t;
        });
        localStorage.setItem(CUSTOM_TPL_KEY, JSON.stringify(state.customTemplates));
        renderAdminStudio();
        renderShowcase();
      });
    });
    body.querySelectorAll('.js-adm-del').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-id');
        state.customTemplates = state.customTemplates.filter(function (t) { return t.id !== id; });
        localStorage.setItem(CUSTOM_TPL_KEY, JSON.stringify(state.customTemplates));
        renderAdminStudio();
        renderShowcase();
      });
    });
    body.querySelectorAll('.js-adm-builtin').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-id');
        if (state.hiddenBuiltInIds.indexOf(id) !== -1) {
          state.hiddenBuiltInIds = state.hiddenBuiltInIds.filter(function (x) { return x !== id; });
        } else {
          state.hiddenBuiltInIds.push(id);
        }
        localStorage.setItem(HIDDEN_TPL_KEY, JSON.stringify(state.hiddenBuiltInIds));
        renderAdminStudio();
        renderShowcase();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    loadStoredState();
    previewModalInstance = new bootstrap.Modal(document.getElementById('previewConfirmModal'));
    existingModalInstance = new bootstrap.Modal(document.getElementById('existingModal'));
    adminModalInstance = new bootstrap.Modal(document.getElementById('adminStudioModal'));

    renderShowcase();
    renderBuilderTab();
    renderLiveSheet();
    renderStaticSections();
    renderActiveBanner();

    document.querySelectorAll('#builderTabs .builder-tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeTab = btn.getAttribute('data-tab');
        renderBuilderTab();
      });
    });

    document.getElementById('btnFillSample').addEventListener('click', function () {
      state.activeRecord = null;
      var keepTpl = state.biodata.templateId;
      state.biodata = JSON.parse(JSON.stringify(D.SAMPLE_BIODATA));
      selectTemplate(keepTpl);
      renderActiveBanner();
    });

    document.getElementById('btnClearForm').addEventListener('click', function () {
      state.activeRecord = null;
      var keepTpl = state.biodata.templateId;
      state.biodata = JSON.parse(JSON.stringify(D.DEFAULT_BIODATA));
      selectTemplate(keepTpl);
      renderActiveBanner();
    });

    document.getElementById('btnAddCustomField').addEventListener('click', function () {
      var lbl = document.getElementById('customFieldLabel');
      var val = document.getElementById('customFieldValue');
      if (!lbl.value.trim() || !val.value.trim()) return;
      state.biodata.customFields.push({
        id: String(Date.now()),
        section: state.activeTab === 'family' ? 'family' : state.activeTab,
        label: lbl.value.trim(),
        value: val.value.trim()
      });
      lbl.value = '';
      val.value = '';
      renderCustomFieldsList();
      renderLiveSheet();
    });

    document.getElementById('btnOpenPreviewConfirm').addEventListener('click', function () {
      var n = document.getElementById('validationNotice');
      if (!state.biodata.fullName || !state.biodata.fullName.trim()) {
        state.activeTab = 'personal';
        renderBuilderTab();
        n.textContent = 'Please enter your Full Name in Personal details to preview and download.';
        n.classList.remove('d-none');
        return;
      }
      n.classList.add('d-none');
      document.getElementById('modalPreviewSheet').innerHTML = Sheet.renderSheetHtml(state.biodata, getBuilderTemplates(), 'modal');
      var passBanner = document.getElementById('savedPassBanner');
      if (state.activeRecord) {
        passBanner.classList.remove('d-none');
        passBanner.classList.add('d-flex');
        document.getElementById('savedPassCodeText').textContent = state.activeRecord.passCode;
      } else {
        passBanner.classList.add('d-none');
        passBanner.classList.remove('d-flex');
      }
      document.getElementById('downloadErrorText').classList.add('d-none');
      previewModalInstance.show();
    });

    document.getElementById('btnDownloadPng').addEventListener('click', async function () {
      var btn = this;
      var errEl = document.getElementById('downloadErrorText');
      errEl.classList.add('d-none');
      btn.disabled = true;
      btn.textContent = 'Preparing PNG...';
      try {
        var rec = saveCurrentBiodataLocally();
        document.getElementById('savedPassBanner').classList.remove('d-none');
        document.getElementById('savedPassBanner').classList.add('d-flex');
        document.getElementById('savedPassCodeText').textContent = rec.passCode;
        await Exporter.downloadPng(state.biodata, getBuilderTemplates());
      } catch (err) {
        errEl.textContent = 'Could not generate PNG file.';
        errEl.classList.remove('d-none');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Download PNG';
      }
    });

    document.getElementById('btnDownloadPdf').addEventListener('click', async function () {
      var btn = this;
      var errEl = document.getElementById('downloadErrorText');
      errEl.classList.add('d-none');
      btn.disabled = true;
      btn.textContent = 'Generating PDF...';
      try {
        var rec = saveCurrentBiodataLocally();
        document.getElementById('savedPassBanner').classList.remove('d-none');
        document.getElementById('savedPassBanner').classList.add('d-flex');
        document.getElementById('savedPassCodeText').textContent = rec.passCode;
        await Exporter.downloadPdf(state.biodata, getBuilderTemplates());
      } catch (err) {
        errEl.textContent = 'Could not generate PDF file.';
        errEl.classList.remove('d-none');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Download PDF';
      }
    });

    document.getElementById('btnCopyPassCode').addEventListener('click', function () {
      var code = document.getElementById('savedPassCodeText').textContent;
      if (code && navigator.clipboard) {
        navigator.clipboard.writeText(code);
        this.textContent = 'Copied';
        var self = this;
        setTimeout(function () { self.textContent = 'Copy'; }, 2000);
      }
    });

    document.querySelectorAll('.js-open-existing').forEach(function (el) {
      el.addEventListener('click', openExistingModal);
    });

    document.getElementById('lookupForm').addEventListener('submit', function (e) {
      e.preventDefault();
      runLookup(document.getElementById('lookupQuery').value);
    });

    document.getElementById('btnOpenAdminStudio').addEventListener('click', function () {
      renderAdminStudio();
      adminModalInstance.show();
    });

    var params = new URLSearchParams(window.location.search);
    if (params.get('studio') === 'admin' || window.location.hash === '#studio-admin') {
      renderAdminStudio();
      adminModalInstance.show();
    }
    window.addEventListener('keydown', function (e) {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        renderAdminStudio();
        adminModalInstance.show();
      }
    });
  });
})();
