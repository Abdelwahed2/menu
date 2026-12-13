/* ============================================================
   النشر على GitHub — بنرفع data/products.json على الريبو مباشرة
   باستخدام GitHub Contents API + توكن fine-grained.
   ملاحظة: التوكن مبيتطبعش ولا بيتبعت لأي مكان غير api.github.com
   ============================================================ */
(function () {
  'use strict';
  var S = window.MenuStore;
  var CFG = window.MENU_CONFIG || {};
  var API = 'https://api.github.com';
  var LS_KEY = (CFG.storageKey || 'menuapp') + '.gh.v1';
  var COMMIT_MSG = 'تحديث المنيو';
  var busy = false;

  function $(id) { return document.getElementById(id); }

  /* ---------- ترميز UTF-8 لـ base64 (عشان العربي) ---------- */
  function utf8Bytes(str) {
    if (window.TextEncoder) return new TextEncoder().encode(str);
    var s = unescape(encodeURIComponent(str)), out = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
    return out;
  }
  function toBase64(str) {
    var bytes = utf8Bytes(str), bin = '', CH = 0x8000;
    for (var i = 0; i < bytes.length; i += CH) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
    }
    return btoa(bin);
  }

  /* ---------- حفظ الإعدادات ---------- */
  function readCfg() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      return raw ? (JSON.parse(raw) || {}) : {};
    } catch (e) { return {}; }
  }
  function writeCfg(cfg) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(cfg)); } catch (e) {}
  }

  /* ---------- الحالة ---------- */
  function setStatus(kind, text, link) {
    var box = $('ghStatus');
    if (!box) return;
    box.className = 'gh-status' + (kind ? ' is-' + kind : '');
    box.innerHTML = '';
    var span = document.createElement('span');
    span.textContent = text;
    box.appendChild(span);
    if (link && link.href) {
      var a = document.createElement('a');
      a.href = link.href;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = link.label || link.href;
      box.appendChild(a);
    }
  }
  function fail(msg) { setStatus('err', msg); busy = false; syncButton(); }

  /* ---------- قراءة الخانات + التحقق ---------- */
  function cleanOwner(v) {
    return String(v || '').trim()
      .replace(/^https?:\/\/(www\.)?github\.com\//i, '')
      .replace(/^@/, '').split(/[\/?#]/)[0];
  }
  function cleanRepo(v) {
    return String(v || '').trim()
      .replace(/^https?:\/\/(www\.)?github\.com\/[^\/]+\//i, '')
      .split(/[\/?#]/)[0].replace(/\.git$/i, '');
  }
  function cleanPath(v) {
    return String(v || '').trim().replace(/^\.\//, '').replace(/^\/+/, '');
  }
  function bad(el) {
    if (el) { el.classList.add('invalid'); el.focus(); }
  }
  function clearBad() {
    ['ghOwner', 'ghRepo', 'ghBranch', 'ghPath', 'ghToken'].forEach(function (id) {
      var el = $(id); if (el) el.classList.remove('invalid');
    });
  }

  function collect() {
    clearBad();
    var cfg = {
      owner: cleanOwner($('ghOwner').value),
      repo: cleanRepo($('ghRepo').value),
      branch: String($('ghBranch').value || '').trim() || 'main',
      path: cleanPath($('ghPath').value) || 'data/products.json',
      token: String($('ghToken').value || '').trim()
    };
    if (!cfg.owner) { fail('اكتب اسم حساب GitHub (أو اسم المنظمة).'); bad($('ghOwner')); return null; }
    if (!/^[A-Za-z0-9._-]+$/.test(cfg.owner)) { fail('اسم الحساب فيه حروف مش مسموحة. اكتبه زي ما هو في GitHub.'); bad($('ghOwner')); return null; }
    if (!cfg.repo) { fail('اكتب اسم الريبو.'); bad($('ghRepo')); return null; }
    if (!/^[A-Za-z0-9._-]+$/.test(cfg.repo)) { fail('اسم الريبو فيه حروف مش مسموحة. اكتبه زي ما هو في GitHub.'); bad($('ghRepo')); return null; }
    if (!/^[A-Za-z0-9._\/-]+$/.test(cfg.path)) { fail('مسار الملف فيه حروف مش مسموحة.'); bad($('ghPath')); return null; }
    if (/\/$/.test(cfg.path)) { fail('مسار الملف لازم يكون اسم ملف، مش فولدر.'); bad($('ghPath')); return null; }
    if (!cfg.token) { fail('الصق التوكن (fine-grained personal access token) الأول.'); bad($('ghToken')); return null; }
    if (/\s/.test(cfg.token) || /^https?:/i.test(cfg.token)) { fail('التوكن مش شكله صح. انسخه من GitHub لوحده من غير مسافات.'); bad($('ghToken')); return null; }
    return cfg;
  }

  /* ---------- نداء GitHub ---------- */
  function callApi(path, opts, token) {
    var headers = {
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'Authorization': 'Bearer ' + token
    };
    if (opts && opts.body) headers['Content-Type'] = 'application/json';
    return fetch(API + path, {
      method: (opts && opts.method) || 'GET',
      headers: headers,
      body: opts && opts.body ? JSON.stringify(opts.body) : undefined,
      cache: 'no-store'
    }).then(function (r) {
      return r.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = null; }
        return { status: r.status, data: data, rate: r.headers.get('x-ratelimit-remaining') };
      });
    }).catch(function () { throw new Error('NET'); });
  }

  function msgFor(code, rate, step, cfg) {
    if (code === 401) return 'التوكن غلط أو انتهت صلاحيته. اعمل توكن جديد من GitHub (Settings → Developer settings → Fine-grained tokens) وجرّب تاني.';
    if (code === 403) {
      if (rate === '0') return 'عدّيت حد الطلبات المسموح من GitHub. استنى شوية وجرّب تاني.';
      return step === 'put'
        ? 'التوكن مش مسموح له يكتب على الريبو ده. لما تعمل التوكن اختار الريبو نفسه وصلاحية Contents: Read and write.'
        : 'التوكن مش مسموح له يقرا الريبو ده. اتأكد إن التوكن متحدد عليه الريبو ده وصلاحية Contents: Read and write.';
    }
    if (code === 404) return 'مش لاقي الريبو «' + ((cfg && cfg.owner ? cfg.owner + '/' : '') + (cfg && cfg.repo ? cfg.repo : '')) + '» أو التوكن مش مسموح له. اتأكد من اسم الحساب واسم الريبو، وإن التوكن متحدد عليه الريبو ده. ولو الريبو لسه جديد وفاضي، ارفع ملفات المشروع الأول عشان البرانش يبقى موجود.';
    if (code === 409) return 'الملف اتغيّر على GitHub بعد ما قريته. اضغط «انشر» تاني وهيتحدّث بالنسخة الأخيرة.';
    if (code === 422) return 'GitHub رفض الطلب. غالباً البرانش مش موجود، أو مسار الملف مش صح.';
    if (code === 413) return 'الملف كبير أوي على الرفع من المتصفح. صغّر الصور وجرّب تاني.';
    return 'GitHub رجّع خطأ رقم ' + code + '. جرّب تاني بعد شوية.';
  }
  function errText(e, step, cfg) {
    var m = String(e && e.message || '');
    if (m === 'NET') return 'مش قادر أوصل لـ GitHub. اتأكد من النت وجرّب تاني.';
    if (m === 'IS_DIR') return 'المسار ده فولدر على GitHub مش ملف. اكتب مسار الملف كامل (مثال: data/products.json).';
    if (m.indexOf('HTTP:') === 0) {
      var p = m.split(':');
      return msgFor(+p[1], p[2] || '', step, cfg);
    }
    return 'حصلت مشكلة مش متوقعة. جرّب تاني.';
  }

  function syncButton() {
    var b = $('ghPublish');
    if (!b) return;
    b.disabled = busy;
    b.textContent = busy ? 'بنشر…' : 'انشر المنيو على GitHub';
  }

  /* ---------- النشر ---------- */
  function publish() {
    if (busy) return;
    var cfg = collect();
    if (!cfg) return;

    busy = true;
    syncButton();
    setStatus('busy', 'بنقرا الملف الحالي من GitHub…');

    var fileApi = '/repos/' + cfg.owner + '/' + cfg.repo + '/contents/' + cfg.path
      .split('/').map(encodeURIComponent).join('/') + '?ref=' + encodeURIComponent(cfg.branch);

    callApi(fileApi, null, cfg.token).then(function (res) {
      if (res.status === 200) {
        if (Array.isArray(res.data)) throw new Error('IS_DIR');
        return res.data && res.data.sha ? res.data.sha : null;
      }
      if (res.status === 404) {
        /* الملف مش موجود — نتأكد الأول إن الريبو نفسه متاح للتوكن */
        return callApi('/repos/' + cfg.owner + '/' + cfg.repo, null, cfg.token).then(function (r2) {
          if (r2.status !== 200) throw new Error('HTTP:' + r2.status + ':' + (r2.rate || ''));
          return null;
        });
      }
      throw new Error('HTTP:' + res.status + ':' + (res.rate || ''));
    }).then(function (sha) {
      setStatus('busy', 'بنرفع المنيو على GitHub…');
      return S.load().then(function (cat) {
        var body = { message: COMMIT_MSG, content: toBase64(S.toJsonText(cat)), branch: cfg.branch };
        if (sha) body.sha = sha;
        return callApi('/repos/' + cfg.owner + '/' + cfg.repo + '/contents/' + cfg.path
          .split('/').map(encodeURIComponent).join('/'), { method: 'PUT', body: body }, cfg.token);
      }).then(function (put) {
        if (put.status !== 200 && put.status !== 201) throw new Error('HTTP:' + put.status + ':' + (put.rate || ''));
        var contentUrl = put.data && put.data.content && put.data.content.html_url;
        var commitUrl = put.data && put.data.commit && put.data.commit.html_url;
        try { localStorage.setItem(LS_KEY + '.publishedAt', new Date().toISOString()); } catch (e) {}
        if (window.MenuAdminRefresh) window.MenuAdminRefresh();
        writeCfg({
          owner: cfg.owner, repo: cfg.repo, branch: cfg.branch, path: cfg.path,
          token: $('ghSaveToken').checked ? cfg.token : ''
        });
        busy = false; syncButton();
        setStatus('ok', 'تم النشر. الملف اتحدّث على GitHub، والموقع بيتحدّث في خلال دقيقة تقريبًا. ', contentUrl
          ? { href: contentUrl, label: 'افتح الملف على GitHub' }
          : { href: 'https://github.com/' + cfg.owner + '/' + cfg.repo, label: 'افتح الريبو' });
        if (commitUrl) {
          var box = $('ghStatus'), a = document.createElement('a');
          a.href = commitUrl; a.target = '_blank'; a.rel = 'noopener'; a.className = 'gh-commit';
          a.textContent = 'شوف التعديل (commit)';
          box.appendChild(a);
        }
      });
    }).catch(function (e) {
      fail(errText(e, 'put', cfg));
    });
  }

  /* ---------- الربط ---------- */
  function init() {
    var form = $('ghPanel');
    if (!form || !S) return;

    var saved = readCfg();
    $('ghOwner').value = saved.owner || '';
    $('ghRepo').value = saved.repo || '';
    $('ghBranch').value = saved.branch || 'main';
    $('ghPath').value = saved.path || 'data/products.json';
    if (saved.token) {
      $('ghToken').value = saved.token;
      $('ghSaveToken').checked = true;
    }
    $('ghTokenNote').hidden = !!saved.token;

    function persist() {
      var cfg = {
        owner: cleanOwner($('ghOwner').value),
        repo: cleanRepo($('ghRepo').value),
        branch: String($('ghBranch').value || '').trim() || 'main',
        path: cleanPath($('ghPath').value) || 'data/products.json',
        token: $('ghSaveToken').checked ? String($('ghToken').value || '').trim() : ''
      };
      writeCfg(cfg);
    }
    ['ghOwner', 'ghRepo', 'ghBranch', 'ghPath'].forEach(function (id) {
      $(id).addEventListener('input', persist);
      $(id).addEventListener('change', persist);
    });

    $('ghToken').addEventListener('input', function () { if ($('ghSaveToken').checked) persist(); });
    $('ghSaveToken').addEventListener('change', function () {
      $('ghTokenNote').hidden = this.checked;
      persist();
      if (!this.checked) setStatus('', 'التوكن اتشال من المتصفح. لو قفلت الصفحة هتحتاج تلصقه تاني.');
    });

    $('ghPublish').addEventListener('click', publish);
    $('ghForget').addEventListener('click', function () {
      if (!confirm('هنمسح اسم الحساب والريبو والتوكن من المتصفح. نكمل؟')) return;
      try { localStorage.removeItem(LS_KEY); } catch (e) {}
      ['ghOwner', 'ghRepo', 'ghPath'].forEach(function (id) { $(id).value = ''; });
      $('ghBranch').value = 'main';
      $('ghPath').value = 'data/products.json';
      $('ghToken').value = '';
      $('ghSaveToken').checked = false;
      $('ghTokenNote').hidden = false;
      setStatus('', 'اتمسحت البيانات المحفوظة من المتصفح.');
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
