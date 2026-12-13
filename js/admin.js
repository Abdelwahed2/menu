/* ============================================================
   صفحة الإدارة
   ============================================================ */
(function () {
  'use strict';
  var S = window.MenuStore, IT = window.ImageTool, CFG = window.MENU_CONFIG || {};
  var cat = null, draft = null, editingId = null, qrData = '';
  var prodQuery = '', prodCat = '';

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function catName(id) {
    var c = (cat.categories || []).filter(function (x) { return x.id === id; })[0];
    return c ? c.name : '—';
  }

  /* ---------- تشغيل ---------- */
  function init() {
    bindStatic();
    S.load().then(function (c) {
      cat = c;
      paint();
    }).catch(function (e) {
      $('statusLine').textContent = 'مشكلة في التحميل: ' + e.message;
    });
  }

  function paint() {
    $('sideLogo').src = cat.store.logo || 'assets/logo.svg';
    bindStoreFields();
    renderCats();
    renderFilter();
    renderProducts();
    renderPickers();
    updateStatus();
    var guess = location.href.replace(/admin\.html.*$/, '').replace(/index\.html.*$/, '');
    if (/^https?:/.test(guess) && !/127\.0\.0\.1|localhost/.test(guess)) $('qrUrl').value = guess;
  }

  function save() {
    cat.__source = 'draft';
    S.saveDraft(cat);
    updateStatus();
  }

  function publishedAt() {
    try { return localStorage.getItem((CFG.storageKey || 'menuapp') + '.gh.v1.publishedAt'); }
    catch (e) { return null; }
  }
  function isPublished(c) {
    var at = publishedAt();
    if (!at || !c || !c.updatedAt) return false;
    var t = new Date(c.updatedAt).getTime(), p = new Date(at).getTime();
    return isFinite(t) && isFinite(p) && t <= p;
  }
  function updateStatus() {
    var n = (cat.products || []).length;
    var src = cat.__source === 'draft' ? 'نسخة محلية' : cat.__source === 'file' ? 'ملف المشروع' : 'بيانات تجريبية';
    var dirty = cat.__source === 'draft' && !isPublished(cat);
    $('statusLine').innerHTML = (cat.categories || []).length + ' قسم · ' + n + ' منتج · المصدر: ' + src +
      (dirty ? ' · <b style="color:#9A6400">فيه تعديلات مش متنشّرة</b>' : '');
    $('prodCount').textContent = n + ' منتج معروضين للعميل';
    $('publishStatus').textContent = dirty
      ? 'فيه تعديلات محفوظة في المتصفح بس. انشرها من قسم «النشر على GitHub» أو نزّل products.json وارفعه عشان تظهر للزباين.'
      : isPublished(cat)
        ? 'آخر تعديل اتنشر على GitHub. الموقع بيظهر التعديل في خلال دقيقة تقريبًا.'
        : 'المعروض دلوقتي جاي من ملف المشروع. أي تعديل هيتحفظ محلياً لحد ما تنشره أو تنزّل الملف.';
  }

  /* ---------- بيانات المكان ---------- */
  function bindStoreFields() {
    var fields = document.querySelectorAll('[data-store]');
    Array.prototype.forEach.call(fields, function (el) {
      var k = el.getAttribute('data-store');
      var v = cat.store[k];
      el.value = (v === 0 || v) ? v : '';
      el.addEventListener('input', function () {
        var val = el.value;
        if (el.type === 'number') val = S.num(val);
        cat.store[k] = val;
        save();
        if (k === 'name') { $('qrName').textContent = val || 'المنيو'; }
      });
    });
  }

  function renderPickers() {
    $('logoPreview').src = cat.store.logo || 'assets/logo.svg';
    $('coverPreview').src = cat.store.cover || 'assets/cover.svg';
  }

  function pickImage(fileInput, noteEl, previewEl, opts, onDone) {
    fileInput.addEventListener('change', function () {
      var f = fileInput.files && fileInput.files[0];
      if (!f) return;
      noteEl.textContent = 'بضغط الصورة…';
      IT.compress(f, opts).then(function (r) {
        noteEl.textContent = 'تم: ' + IT.human(r.originalBytes) + ' ← ' + IT.human(r.bytes) +
          ' (' + r.width + '×' + r.height + ')' + (r.savedPct ? ' · وفّرت ' + r.savedPct + '%' : '');
        previewEl.src = r.dataUrl;
        onDone(r.dataUrl);
      }).catch(function (e) {
        noteEl.textContent = 'مش قادر أقرا الصورة: ' + e.message;
      });
      fileInput.value = '';
    });
  }

  /* ---------- الأقسام ---------- */
  function renderCats() {
    if (!cat.categories.length) {
      $('catsList').innerHTML = '<p class="img-note">مفيش أقسام. اضغط «قسم جديد».</p>';
      return;
    }
    $('catsList').innerHTML = cat.categories.map(function (c, i) {
      var count = cat.products.filter(function (p) { return p.categoryId === c.id; }).length;
      return '<div class="p-row" data-cid="' + esc(c.id) + '">' +
        '<div class="p-main"><input class="input" data-catname="' + esc(c.id) + '" value="' + esc(c.name) + '"></div>' +
        '<span class="tag">' + count + ' منتج</span>' +
        '<div class="p-actions">' +
        '<button class="mini-btn" data-cup="' + i + '" title="لأعلى">↑</button>' +
        '<button class="mini-btn" data-cdown="' + i + '" title="لتحت">↓</button>' +
        '<button class="mini-btn danger" data-cdel="' + i + '" title="حذف">✕</button>' +
        '</div></div>';
    }).join('');

    Array.prototype.forEach.call($('catsList').querySelectorAll('[data-catname]'), function (inp) {
      inp.addEventListener('input', function () {
        var id = inp.getAttribute('data-catname');
        var c = cat.categories.filter(function (x) { return x.id === id; })[0];
        if (c) { c.name = inp.value; save(); }
      });
    });
  }

  function bindCatsEvents() {
    $('addCat').addEventListener('click', function () {
      cat.categories.push({ id: S.uid('c'), name: 'قسم جديد' });
      save(); renderCats(); renderFilter();
      var inputs = $('catsList').querySelectorAll('[data-catname]');
      if (inputs.length) { var last = inputs[inputs.length - 1]; last.focus(); last.select(); }
    });
    $('catsList').addEventListener('click', function (e) {
      var up = e.target.closest('[data-cup]'), down = e.target.closest('[data-cdown]'), del = e.target.closest('[data-cdel]');
      if (up) {
        var i = +up.getAttribute('data-cup');
        if (i > 0) { var t = cat.categories[i - 1]; cat.categories[i - 1] = cat.categories[i]; cat.categories[i] = t; }
      } else if (down) {
        var j = +down.getAttribute('data-cdown');
        if (j < cat.categories.length - 1) { var t2 = cat.categories[j + 1]; cat.categories[j + 1] = cat.categories[j]; cat.categories[j] = t2; }
      } else if (del) {
        var k = +del.getAttribute('data-cdel');
        var target = cat.categories[k];
        var used = cat.products.filter(function (p) { return p.categoryId === target.id; }).length;
        if (used && !confirm('فيه ' + used + ' منتج في القسم ده. هيتنقلوا لأول قسم تاني. نكمل؟')) return;
        cat.categories.splice(k, 1);
        var fallback = cat.categories[0] ? cat.categories[0].id : '';
        cat.products.forEach(function (p) { if (p.categoryId === target.id) p.categoryId = fallback; });
      } else return;
      save(); renderCats(); renderFilter(); renderProducts();
    });
  }

  /* ---------- المنتجات ---------- */
  function renderFilter() {
    var html = '<option value="">كل الأقسام</option>' + cat.categories.map(function (c) {
      return '<option value="' + esc(c.id) + '"' + (prodCat === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>';
    }).join('');
    $('prodFilter').innerHTML = html;
  }

  function visibleProducts() {
    var q = prodQuery.trim().toLowerCase();
    return cat.products.filter(function (p) {
      if (prodCat && p.categoryId !== prodCat) return false;
      if (q && (p.name + ' ' + (p.desc || '')).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
  }

  function renderProducts() {
    var list = visibleProducts();
    if (!list.length) {
      $('productsList').innerHTML = '<p class="img-note">مفيش منتجات مطابقة. اضغط «منتج جديد» أو غيّر البحث.</p>';
      return;
    }
    $('productsList').innerHTML = list.map(function (p) {
      var idx = cat.products.indexOf(p);
      var optCount = (p.options || []).reduce(function (n, g) { return n + (g.choices ? g.choices.length : 0); }, 0);
      return '<div class="p-row" data-pid="' + esc(p.id) + '">' +
        '<img src="' + esc(p.image || 'assets/logo.svg') + '" alt="">' +
        '<div class="p-main">' +
        '<div class="p-name">' + esc(p.name) +
        (p.available ? '' : ' <span class="tag off">خلص</span>') +
        (p.featured ? ' <span class="tag ok">مقدمة</span>' : '') + '</div>' +
        '<div class="p-meta"><span><b>' + S.egp(p.price) + '</b></span><span>' + esc(catName(p.categoryId)) + '</span>' +
        (optCount ? '<span>' + optCount + ' خيار</span>' : '') + '</div>' +
        '</div>' +
        '<div class="p-actions">' +
        '<button class="mini-btn" data-pedit="' + idx + '" title="تعديل">✎</button>' +
        '<button class="mini-btn" data-pdup="' + idx + '" title="نسخة">⧉</button>' +
        '<button class="mini-btn danger" data-pdel="' + idx + '" title="حذف">✕</button>' +
        '</div></div>';
    }).join('');
  }

  function bindProductsEvents() {
    $('prodSearch').addEventListener('input', function (e) { prodQuery = e.target.value; renderProducts(); });
    $('prodFilter').addEventListener('change', function (e) { prodCat = e.target.value; renderProducts(); });
    $('addProduct').addEventListener('click', function () { openModal(null); });
    $('productsList').addEventListener('click', function (e) {
      var ed = e.target.closest('[data-pedit]'), dup = e.target.closest('[data-pdup]'), del = e.target.closest('[data-pdel]');
      if (ed) openModal(cat.products[+ed.getAttribute('data-pedit')].id);
      else if (dup) {
        var src = cat.products[+dup.getAttribute('data-pdup')];
        var copy = JSON.parse(JSON.stringify(src));
        copy.id = S.uid('p');
        copy.name = src.name + ' (نسخة)';
        copy.options = copy.options.map(function (g) {
          g.id = S.uid('o'); g.choices = g.choices.map(function (c) { c.id = S.uid('ch'); return c; }); return g;
        });
        cat.products.splice(cat.products.indexOf(src) + 1, 0, copy);
        save(); renderProducts(); toast('اتعملت نسخة');
      } else if (del) {
        var p = cat.products[+del.getAttribute('data-pdel')];
        if (!confirm('نحذف «' + p.name + '»؟')) return;
        cat.products.splice(cat.products.indexOf(p), 1);
        save(); renderProducts();
      }
    });
  }

  /* ---------- مودال المنتج ---------- */
  function openModal(id) {
    editingId = id;
    var p = id ? cat.products.filter(function (x) { return x.id === id; })[0] : null;
    draft = p ? JSON.parse(JSON.stringify(p)) : {
      id: S.uid('p'), name: '', desc: '', price: '', categoryId: (cat.categories[0] || {}).id || '',
      image: '', available: true, featured: false, options: []
    };
    $('modalTitle').textContent = p ? 'تعديل: ' + p.name : 'منتج جديد';
    $('fName').value = draft.name || '';
    $('fPrice').value = (draft.price === 0 || draft.price) ? draft.price : '';
    $('fDesc').value = draft.desc || '';
    $('fAvailable').checked = draft.available !== false;
    $('fFeatured').checked = !!draft.featured;
    $('fCat').innerHTML = cat.categories.map(function (c) {
      return '<option value="' + esc(c.id) + '"' + (c.id === draft.categoryId ? ' selected' : '') + '>' + esc(c.name) + '</option>';
    }).join('');
    if (!cat.categories.length) $('fCat').innerHTML = '<option value="">— اعمل قسم الأول —</option>';
    $('fImgPreview').src = draft.image || 'assets/logo.svg';
    $('fImgNote').textContent = 'بتتصغّر لـ ' + (CFG.imageMaxSize || 900) + ' بكسل وبتتضغط أوتوماتيك.';
    renderOptions();
    $('productModal').classList.add('show');
    setTimeout(function () { $('fName').focus(); }, 60);
  }
  function closeModal() { $('productModal').classList.remove('show'); draft = null; editingId = null; }

  function renderOptions() {
    var host = $('optGroups');
    if (!draft.options.length) {
      host.innerHTML = '<p class="img-note">مفيش خيارات. المنتج هيتضاف للسلة على طول من غير أسئلة.</p>';
      return;
    }
    host.innerHTML = draft.options.map(function (g, gi) {
      var choices = g.choices.map(function (c, ci) {
        return '<div class="choice-row">' +
          '<input class="input" data-oc-name="' + gi + ',' + ci + '" value="' + esc(c.name) + '" placeholder="اسم الاختيار">' +
          '<input class="input delta-input" type="number" step="1" data-oc-price="' + gi + ',' + ci + '" value="' + (c.price || '') + '" placeholder="+0">' +
          '<button class="mini-btn danger" data-oc-del="' + gi + ',' + ci + '" type="button">✕</button>' +
          '</div>';
      }).join('');
      return '<div class="opt-editor">' +
        '<div class="opt-editor-head">' +
        '<input class="input" data-og-name="' + gi + '" value="' + esc(g.name) + '" placeholder="اسم المجموعة (مستوى السكر)">' +
        '<label class="checkline"><input type="checkbox" data-og-multi="' + gi + '"' + (g.multi ? ' checked' : '') + '>متعدد</label>' +
        '<label class="checkline"><input type="checkbox" data-og-req="' + gi + '"' + (g.required !== false ? ' checked' : '') + '>مطلوب</label>' +
        '<button class="mini-btn danger" data-og-del="' + gi + '" type="button">✕</button>' +
        '</div>' + choices +
        '<button class="file-btn" data-oc-add="' + gi + '" type="button">+ اختيار</button>' +
        '</div>';
    }).join('');
  }

  function bindOptionsEvents() {
    $('addOptGroup').addEventListener('click', function () {
      if (!draft) return;
      draft.options.push({ id: S.uid('o'), name: 'خيارات', multi: false, required: true, choices: [{ id: S.uid('ch'), name: 'اختيار ١', price: 0 }] });
      renderOptions();
    });
    var host = $('optGroups');
    host.addEventListener('input', function (e) {
      var t = e.target;
      if (t.hasAttribute('data-og-name')) {
        draft.options[+t.getAttribute('data-og-name')].name = t.value;
      } else if (t.hasAttribute('data-og-multi')) {
        draft.options[+t.getAttribute('data-og-multi')].multi = t.checked;
      } else if (t.hasAttribute('data-og-req')) {
        draft.options[+t.getAttribute('data-og-req')].required = t.checked;
      } else if (t.hasAttribute('data-oc-name')) {
        var a = t.getAttribute('data-oc-name').split(',');
        draft.options[+a[0]].choices[+a[1]].name = t.value;
      } else if (t.hasAttribute('data-oc-price')) {
        var b = t.getAttribute('data-oc-price').split(',');
        draft.options[+b[0]].choices[+b[1]].price = S.num(t.value);
      }
    });
    host.addEventListener('change', function (e) {
      var t = e.target;
      if (t.hasAttribute('data-og-multi')) draft.options[+t.getAttribute('data-og-multi')].multi = t.checked;
      if (t.hasAttribute('data-og-req')) draft.options[+t.getAttribute('data-og-req')].required = t.checked;
    });
    host.addEventListener('click', function (e) {
      var add = e.target.closest('[data-oc-add]'), delc = e.target.closest('[data-oc-del]'), delg = e.target.closest('[data-og-del]');
      if (add) {
        draft.options[+add.getAttribute('data-oc-add')].choices.push({ id: S.uid('ch'), name: 'اختيار', price: 0 });
        renderOptions();
      } else if (delc) {
        var a = delc.getAttribute('data-oc-del').split(',');
        draft.options[+a[0]].choices.splice(+a[1], 1);
        renderOptions();
      } else if (delg) {
        draft.options.splice(+delg.getAttribute('data-og-del'), 1);
        renderOptions();
      }
    });
  }

  function saveProduct() {
    if (!draft) return;
    var name = $('fName').value.trim();
    var price = $('fPrice').value;
    if (!name) { toast('اكتب اسم المنتج'); $('fName').focus(); return; }
    if (price === '' || isNaN(S.num(price))) { toast('اكتب سعر صحيح'); $('fPrice').focus(); return; }
    draft.name = name;
    draft.price = S.num(price);
    draft.desc = $('fDesc').value.trim();
    draft.categoryId = $('fCat').value || (cat.categories[0] || {}).id || '';
    draft.available = $('fAvailable').checked;
    draft.featured = $('fFeatured').checked;
    draft.options = draft.options.filter(function (g) {
      g.choices = g.choices.filter(function (c) { return c.name.trim(); });
      return g.name.trim() && g.choices.length;
    });
    if (editingId) {
      var i = cat.products.findIndex(function (p) { return p.id === editingId; });
      if (i >= 0) cat.products[i] = draft; else cat.products.push(draft);
    } else {
      cat.products.push(draft);
    }
    save();
    renderProducts();
    closeModal();
    toast('تم حفظ المنتج', true);
  }

  /* ---------- النشر ---------- */
  function bindPublishEvents() {
    function doExport() {
      if (!cat) return;
      S.exportFile(cat);
      toast('اتنزل products.json — حطه مكان الملف القديم', true);
      $('publishStatus').textContent = 'اتنزّل الملف. حطه في data/products.json جوه المشروع وارفعه على GitHub Pages.';
    }
    $('topExport').addEventListener('click', doExport);
    $('exportBtn').addEventListener('click', doExport);

    $('importFile').addEventListener('change', function () {
      var f = $('importFile').files && $('importFile').files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var json = JSON.parse(reader.result);
          cat = S.normalize(json);
          cat.__source = 'draft';
          save(); paint();
          toast('تم استيراد الملف', true);
        } catch (e) { toast('الملف مش JSON صحيح'); }
      };
      reader.readAsText(f);
      $('importFile').value = '';
    });

    $('resetDraft').addEventListener('click', function () {
      if (!confirm('هتمسح التعديلات المحفوظة في المتصفح وترجع لملف المشروع. نكمل؟')) return;
      S.clearDraft();
      S.load().then(function (c) { cat = c; paint(); toast('اتمسحت التعديلات المحلية'); });
    });

    $('resetDemo').addEventListener('click', function () {
      if (!confirm('هترجع للبيانات التجريبية وتلغي كل التعديلات. نكمل؟')) return;
      cat = S.normalize(window.MENU_DEMO);
      cat.__source = 'draft';
      save(); paint(); toast('رجعت للبيانات التجريبية');
    });
  }

  /* ---------- QR ---------- */
  function qrToPng(qr, px) {
    var n = qr.getModuleCount(), quiet = 4, total = n + quiet * 2;
    var cell = Math.max(1, Math.floor(px / total)), size = cell * total;
    var canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = '#16130F';
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
      if (qr.isDark(r, c)) ctx.fillRect((c + quiet) * cell, (r + quiet) * cell, cell, cell);
    }
    return canvas.toDataURL('image/png');
  }
  function bindQrEvents() {
    $('qrMake').addEventListener('click', function () {
      var url = $('qrUrl').value.trim();
      if (!url) { toast('اكتب رابط المنيو الأول'); $('qrUrl').focus(); return; }
      try {
        var qr = qrcode(0, 'M');
        qr.addData(url);
        qr.make();
        qrData = qrToPng(qr, 720);
        $('qrImg').src = qrData;
        $('qrName').textContent = (cat && cat.store.name) || 'المنيو';
        $('qrUrlText').textContent = url;
        $('printCard').hidden = false;
        $('qrEmpty').hidden = true;
        toast('تم عمل الكود', true);
      } catch (e) { toast('مش قادر أعمل كود للرابط ده'); }
    });
    $('qrDownload').addEventListener('click', function () {
      if (!qrData) { toast('اعمل الكود الأول'); return; }
      var a = document.createElement('a');
      a.href = qrData;
      a.download = 'menu-qr.png';
      document.body.appendChild(a); a.click(); a.remove();
    });
    $('qrPrint').addEventListener('click', function () {
      if (!qrData) { toast('اعمل الكود الأول'); return; }
      window.print();
    });
  }

  /* ---------- ربط عام ---------- */
  function bindStatic() {
    bindCatsEvents();
    bindProductsEvents();
    bindOptionsEvents();
    bindPublishEvents();
    bindQrEvents();

    $('modalClose').addEventListener('click', closeModal);
    $('modalCancel').addEventListener('click', closeModal);
    $('modalSave').addEventListener('click', saveProduct);
    $('productModal').addEventListener('click', function (e) { if (e.target === $('productModal')) closeModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

    pickImage($('logoFile'), $('logoNote'), $('logoPreview'), { maxSize: 400, maxKB: 60, keepAlpha: true }, function (u) {
      cat.store.logo = u; save(); $('sideLogo').src = u;
    });
    pickImage($('coverFile'), $('coverNote'), $('coverPreview'), { maxSize: 1600, maxKB: 160 }, function (u) {
      cat.store.cover = u; save();
    });
    pickImage($('fImage'), $('fImgNote'), $('fImgPreview'), { maxSize: CFG.imageMaxSize || 900, maxKB: CFG.imageMaxKB || 90 }, function (u) {
      if (draft) draft.image = u;
    });

    $('logoClear').addEventListener('click', function () {
      cat.store.logo = ''; save(); renderPickers(); $('sideLogo').src = 'assets/logo.svg';
    });
    $('coverClear').addEventListener('click', function () {
      cat.store.cover = ''; save(); renderPickers();
    });
    $('fImgClear').addEventListener('click', function () {
      if (draft) draft.image = '';
      $('fImgPreview').src = 'assets/logo.svg';
      $('fImgNote').textContent = 'الصورة اتمسحت.';
    });
  }

  var toastTimer;
  function toast(msg, ok) {
    var t = $('toast');
    t.querySelector('span').textContent = msg;
    t.classList.toggle('ok', !!ok);
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  window.MenuAdminRefresh = function () { if (cat) updateStatus(); };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
