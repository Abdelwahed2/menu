/* ============================================================
   صفحة المنيو (واجهة العميل)
   ============================================================ */
(function () {
  'use strict';
  var S = window.MenuStore;
  var CFG = window.MENU_CONFIG || {};
  var CUR = CFG.currency || 'ج.م';
  var cat = null, cart = [], activeCat = '', query = '';
  var CUSTOMER_KEY = (CFG.storageKey || 'menuapp') + '.customer.v1';

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function money(v) { return S.egp(v); }
  function store() { return (cat && cat.store) || {}; }
  function waNum() { return S.waNumber(store().whatsapp || CFG.whatsappNumber); }

  /* ---------- تشغيل ---------- */
  function init() {
    cart = S.readCart();
    bindUI();
    S.load().then(function (c) {
      cat = c;
      paint();
      renderCart();
    }).catch(function (e) {
      $('menuRoot').innerHTML = '<div class="empty-state"><b>مشكلة في تحميل المنيو</b>' + esc(e.message) + '</div>';
    });
  }

  function paint() {
    var st = store();
    document.title = (st.name || 'المنيو') + ' — المنيو';
    $('brandName').textContent = st.name || 'المنيو';
    $('footName').textContent = st.name || 'المنيو';
    $('heroTitle').textContent = st.name || 'المنيو';
    $('heroKicker').textContent = st.kicker || 'منيو إلكتروني';
    $('heroTagline').textContent = st.tagline || '';
    $('heroTagline').hidden = !st.tagline;

    var logo = st.logo || 'assets/logo.svg';
    $('brandLogo').src = logo; $('footLogo').src = logo;
    if (st.cover) { $('heroImg').src = st.cover; $('heroImg').hidden = false; }

    var meta = [];
    if (st.hours) meta.push(iconClock + '<span>' + esc(st.hours) + '</span>');
    if (st.address) meta.push(iconPin + '<span>' + esc(st.address) + '</span>');
    if (st.phone) meta.push(iconPhone + '<span dir="ltr">' + esc(st.phone) + '</span>');
    $('heroMeta').innerHTML = meta.join('');

    if (st.phone) {
      $('heroCall').hidden = false;
      $('heroCall').href = 'tel:' + S.digits(st.phone);
      $('heroCall').textContent = 'اتصل بينا';
    }
    if (st.notice) {
      var n = document.createElement('div');
      n.className = 'notice';
      n.textContent = st.notice;
      $('heroMeta').after(n);
    }

    var lines = [];
    if (st.address) lines.push(iconPin + '<span>' + esc(st.address) + '</span>');
    if (st.hours) lines.push(iconClock + '<span>' + esc(st.hours) + '</span>');
    if (st.phone) lines.push(iconPhone + '<span dir="ltr">' + esc(st.phone) + '</span>');
    lines.push(iconWa + '<span>الطلبات على واتساب</span>');
    $('footLines').innerHTML = lines.join('');

    renderChips();
    renderMenu();
  }

  var iconClock = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  var iconPin = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>';
  var iconPhone = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h3l2 5-2.2 1.4a12 12 0 0 0 5.8 5.8L15 13l5 2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 5.2 2 2 0 0 1 5 3Z"/></svg>';
  var iconWa = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2Zm0 2a8 8 0 1 1-4.2 14.8l-.4-.2-2.6.7.7-2.5-.2-.4A8 8 0 0 1 12 4Zm-3.1 4.3c-.2 0-.5.1-.7.4-.3.3-.8.9-.8 1.9 0 1 .7 2 1 2.4.3.4 1.6 2.4 3.9 3.3 1.9.7 2.3.6 2.7.6.4 0 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1 0-.1-.2-.2-.4-.3l-1.4-.7c-.2-.1-.4-.1-.5.1l-.6.8c-.1.1-.3.2-.5.1-.2-.1-.9-.3-1.7-1.1-.6-.6-1-1.2-1.1-1.4-.1-.2 0-.3.1-.4l.4-.5c.1-.2.1-.3 0-.4l-.6-1.5c-.2-.4-.3-.4-.5-.4h-.4Z"/></svg>';

  /* ---------- الأقسام والمنيو ---------- */
  function catsWithItems() {
    return (cat.categories || []).filter(function (c) {
      return (cat.products || []).some(function (p) { return p.categoryId === c.id; });
    });
  }
  function renderChips() {
    var list = catsWithItems();
    var html = '<button class="chip' + (activeCat === '' ? ' active' : '') + '" data-cat="">الكل</button>';
    list.forEach(function (c) {
      html += '<button class="chip' + (activeCat === c.id ? ' active' : '') + '" data-cat="' + esc(c.id) + '">' + esc(c.name) + '</button>';
    });
    $('catBar').innerHTML = html;
    Array.prototype.forEach.call($('catBar').querySelectorAll('.chip'), function (b) {
      b.addEventListener('click', function () {
        activeCat = b.getAttribute('data-cat');
        renderChips(); renderMenu();
        var target = activeCat ? document.querySelector('[data-section="' + activeCat + '"]') : null;
        if (target) {
          var y = target.getBoundingClientRect().top + window.pageYOffset - 150;
          window.scrollTo({ top: y, behavior: 'smooth' });
        } else {
          window.scrollTo({ top: $('menuRoot').offsetTop - 120, behavior: 'smooth' });
        }
      });
    });
  }

  function match(p) {
    if (!query) return true;
    var q = query.trim().toLowerCase();
    return (p.name + ' ' + (p.desc || '')).toLowerCase().indexOf(q) >= 0;
  }

  function cardHtml(p) {
    var img = p.image || placeholder(p.name);
    var soldout = p.available ? '' : '<div class="badge-soldout">خلص مؤقتاً</div>';
    var feat = p.featured && p.available ? '<span class="badge-feat">الأكثر طلباً</span>' : '';
    return '<article class="card" data-open="' + esc(p.id) + '">' +
      '<div class="card-media"><img loading="lazy" decoding="async" src="' + esc(img) + '" alt="' + esc(p.name) + '">' + feat + soldout + '</div>' +
      '<div class="card-body">' +
      '<div class="card-name">' + esc(p.name) + '</div>' +
      (p.desc ? '<div class="card-desc">' + esc(p.desc) + '</div>' : '<div class="card-desc"></div>') +
      '<div class="card-foot">' +
      '<div class="price">' + money(p.price) + '</div>' +
      (p.available ? '<button class="add-btn" data-add="' + esc(p.id) + '" aria-label="أضف ' + esc(p.name) + '">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button>' : '') +
      '</div></div></article>';
  }

  function renderMenu() {
    var list = catsWithItems();
    var html = '';
    var shown = 0;
    list.forEach(function (c) {
      if (activeCat && activeCat !== c.id) return;
      var items = cat.products.filter(function (p) { return p.categoryId === c.id && match(p); });
      if (!items.length) return;
      shown += items.length;
      items.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });
      html += '<section class="cat-section" data-section="' + esc(c.id) + '">' +
        '<h2 class="cat-title">' + esc(c.name) + ' <small>' + items.length + ' صنف</small></h2>' +
        '<div class="grid">' + items.map(cardHtml).join('') + '</div></section>';
    });
    if (!shown) {
      html = '<div class="empty-state"><b>' + (query ? 'مفيش نتائج للبحث ده' : 'المنيو فاضي') + '</b>' +
        (query ? 'جرّب كلمة تانية.' : 'صاحب المكان لسه بيضيف الأصناف.') + '</div>';
    }
    $('menuRoot').innerHTML = html;
  }

  function placeholder(name) {
    var hue = 24;
    for (var i = 0; i < (name || '').length; i++) hue = (hue + name.charCodeAt(i) * 7) % 360;
    var body = '<path d="M3.5 11.5h17a8.5 8.5 0 0 1-17 0Z"/><path d="M8.5 8.2c0-2 1.6-2 1.6-4M13.9 8.2c0-2 1.6-2 1.6-4"/>';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="hsl(' + hue + ',64%,96%)"/><stop offset="1" stop-color="hsl(' + hue + ',46%,85%)"/>' +
      '</linearGradient></defs><rect width="480" height="360" fill="url(#g)"/>' +
      '<circle cx="240" cy="180" r="92" fill="hsl(' + hue + ',72%,99%)" opacity=".9"/>' +
      '<g transform="translate(240,180) scale(4.6) translate(-12,-12)" fill="none" stroke="hsl(' + hue + ',42%,36%)" ' +
      'stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">' + body + '</g></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }


  /* ---------- شيت المنتج ---------- */
  var sheetState = { p: null, qty: 1 };

  function openSheet(id) {
    var p = cat.products.filter(function (x) { return x.id === id; })[0];
    if (!p || !p.available) return;
    sheetState.p = p; sheetState.qty = 1;
    $('sheetImg').src = p.image || placeholder(p.name);
    $('sheetName').textContent = p.name;
    $('sheetDesc').textContent = p.desc || '';
    $('sheetDesc').hidden = !p.desc;
    var html = '';
    (p.options || []).forEach(function (g) {
      if (!g.choices || !g.choices.length) return;
      html += '<div class="opt-group" data-group="' + esc(g.id) + '">' +
        '<div class="opt-head"><b>' + esc(g.name) + '</b><em>' + (g.multi ? 'تقدر تختار أكتر من واحد' : (g.required ? 'مطلوب' : 'اختياري')) + '</em></div>' +
        '<div class="opt-list">' + g.choices.map(function (c, i) {
          var checked = (!g.multi && g.required && i === 0) ? ' checked' : '';
          return '<label class="opt-pill"><input type="' + (g.multi ? 'checkbox' : 'radio') + '" name="og_' + esc(g.id) + '" value="' + esc(c.id) + '"' + checked + '>' +
            '<span>' + esc(c.name) + '</span>' +
            (c.price ? '<span class="delta">+ ' + S.num(c.price) + ' ' + CUR + '</span>' : '') + '</label>';
        }).join('') + '</div></div>';
    });
    $('sheetOptions').innerHTML = html;
    $('sheetQty').textContent = '1';
    Array.prototype.forEach.call($('sheetOptions').querySelectorAll('input'), function (inp) {
      inp.addEventListener('change', updateSheetPrice);
    });
    updateSheetPrice();
    $('sheet').classList.add('open');
    $('sheet').setAttribute('aria-hidden', 'false');
    $('scrim').classList.add('show');
    document.body.classList.add('no-scroll');
  }

  function sheetSelections() {
    var p = sheetState.p, sel = [], extra = 0;
    (p.options || []).forEach(function (g) {
      var picked = $('sheetOptions').querySelectorAll('input[name="og_' + g.id + '"]:checked');
      Array.prototype.forEach.call(picked, function (inp) {
        var c = g.choices.filter(function (x) { return x.id === inp.value; })[0];
        if (c) { sel.push({ group: g.name, name: c.name, price: S.num(c.price) }); extra += S.num(c.price); }
      });
    });
    return { sel: sel, extra: extra };
  }
  function updateSheetPrice() {
    var s = sheetSelections();
    var unit = S.num(sheetState.p.price) + s.extra;
    $('sheetPrice').textContent = money(unit * sheetState.qty);
  }
  function closeSheet() {
    $('sheet').classList.remove('open');
    $('sheet').setAttribute('aria-hidden', 'true');
    if (!$('drawer').classList.contains('open')) {
      $('scrim').classList.remove('show');
      document.body.classList.remove('no-scroll');
    }
  }
  function addFromSheet() {
    var s = sheetSelections(), p = sheetState.p;
    var key = p.id + '|' + s.sel.map(function (x) { return x.name; }).sort().join(',');
    var existing = cart.filter(function (i) { return i.key === key; })[0];
    if (existing) existing.qty += sheetState.qty;
    else cart.push({
      key: key, id: p.id, name: p.name, image: p.image || '',
      price: S.num(p.price) + s.extra, qty: sheetState.qty, opts: s.sel
    });
    S.saveCart(cart);
    renderCart();
    closeSheet();
    toast('اتضاف للسلة · ' + p.name, true);
  }

  /* ---------- السلة ---------- */
  function cartCount() { return cart.reduce(function (n, i) { return n + i.qty; }, 0); }
  function subtotal() { return cart.reduce(function (n, i) { return n + i.price * i.qty; }, 0); }
  function orderType() {
    var r = document.querySelector('input[name="orderType"]:checked');
    return r ? r.value : 'delivery';
  }
  function deliveryFee() {
    var st = store();
    return (orderType() === 'delivery' && cart.length) ? S.num(st.deliveryFee) : 0;
  }
  function grandTotal() { return subtotal() + deliveryFee(); }

  function renderCart() {
    var n = cartCount();
    $('cartCount').textContent = n;
    $('cartCount').hidden = n === 0;
    $('fabCount').textContent = n;
    $('fabTotal').textContent = money(grandTotal());
    $('cartFab').classList.toggle('show', n > 0);
    $('cartBtn').setAttribute('aria-label', 'السلة (' + n + ')');

    if (!cart.length) {
      $('cartList').innerHTML = '';
      $('cartEmpty').hidden = false;
      $('toCheckout').disabled = true;
      $('sendWa').disabled = true;
      $('totals').innerHTML = '';
      $('drawerFoot').hidden = true;
      return;
    }
    if ($('sentView').hidden) $('drawerFoot').hidden = false;
    $('cartEmpty').hidden = true;
    $('toCheckout').disabled = false;
    $('sendWa').disabled = false;

    $('cartList').innerHTML = cart.map(function (it, idx) {
      var opts = (it.opts || []).map(function (o) { return esc(o.group) + ': ' + esc(o.name); }).join(' · ');
      return '<div class="cart-line">' +
        '<img class="cart-thumb" src="' + esc(it.image || placeholder(it.name)) + '" alt="">' +
        '<div class="cart-line-main">' +
        '<div class="cart-line-name">' + esc(it.name) + '</div>' +
        (opts ? '<div class="cart-line-opts">' + opts + '</div>' : '') +
        '<div class="cart-line-row">' +
        '<div class="qty"><button type="button" data-dec="' + idx + '" aria-label="أقل">−</button><b>' + it.qty + '</b><button type="button" data-inc="' + idx + '" aria-label="أكتر">+</button></div>' +
        '<span class="line-price">' + money(it.price * it.qty) + '</span>' +
        '</div>' +
        '<button type="button" class="link-danger" data-del="' + idx + '">شيل من السلة</button>' +
        '</div></div>';
    }).join('');

    var st = store(), fee = deliveryFee();
    var html = '<div class="row"><span>المجموع الفرعي</span><span>' + money(subtotal()) + '</span></div>';
    if (fee) html += '<div class="row"><span>التوصيل</span><span>' + money(fee) + '</span></div>';
    html += '<div class="row grand"><span>الإجمالي</span><span>' + money(grandTotal()) + '</span></div>';
    if (st.minOrder && subtotal() < S.num(st.minOrder)) {
      html += '<div class="row" style="color:#C0392B;font-size:12px"><span>أقل قيمة للطلب ' + money(st.minOrder) + '</span><span></span></div>';
    }
    $('totals').innerHTML = html;
  }

  /* ---------- الدرج ---------- */
  function openDrawer() {
    $('drawer').classList.add('open');
    $('drawer').setAttribute('aria-hidden', 'false');
    $('scrim').classList.add('show');
    document.body.classList.add('no-scroll');
    showView('cart');
  }
  function closeDrawer() {
    $('drawer').classList.remove('open');
    $('drawer').setAttribute('aria-hidden', 'true');
    $('scrim').classList.remove('show');
    document.body.classList.remove('no-scroll');
    showView('cart');
  }
  function showView(v) {
    $('cartView').hidden = v !== 'cart';
    $('checkoutView').hidden = v !== 'checkout';
    $('sentView').hidden = v !== 'sent';
    $('drawerTitle').textContent = v === 'checkout' ? 'بيانات الطلب' : v === 'sent' ? 'تم' : 'سلة الطلب';
    $('toCheckout').hidden = v !== 'cart';
    $('sendWa').hidden = v !== 'checkout';
    $('drawerFoot').hidden = v === 'sent';
    if (v === 'cart') renderCart();
  }

  /* ---------- الإرسال على واتساب ---------- */
  function buildMessage(phone) {
    var st = store(), type = orderType();
    var L = [];
    L.push('*طلب جديد* 🧾');
    L.push('*' + (st.name || 'المنيو') + '*');
    L.push('');
    var name = $('cName').value.trim();
    if (name) L.push('👤 الاسم: ' + name);
    if (phone) L.push('📱 الموبايل: ' + phone);
    L.push('🧭 ' + (type === 'delivery' ? 'توصيل' : type === 'pickup' ? 'استلام من الفرع' : 'في المطعم'));
    if (type === 'delivery') {
      var addr = $('cAddress').value.trim();
      if (addr) L.push('📍 العنوان: ' + addr);
    }
    if (type === 'dinein') {
      var tb = $('cTable').value.trim();
      if (tb) L.push('🪑 الطاولة: ' + tb);
    }
    L.push('──────────');
    cart.forEach(function (it, i) {
      L.push((i + 1) + ') ' + it.name + ' × ' + it.qty);
      (it.opts || []).forEach(function (o) {
        L.push('   • ' + o.group + ': ' + o.name + (o.price ? ' (+' + S.num(o.price) + ' ' + CUR + ')' : ''));
      });
      L.push('   = ' + money(it.price * it.qty));
    });
    L.push('──────────');
    L.push('المجموع: ' + money(subtotal()));
    var fee = deliveryFee();
    if (fee) L.push('التوصيل: ' + money(fee));
    L.push('*الإجمالي: ' + money(grandTotal()) + '*');
    var notes = $('cNotes').value.trim();
    if (notes) { L.push(''); L.push('📝 ملاحظات: ' + notes); }
    return L.join('\n');
  }

  function sendOrder() {
    if (!cart.length) return;
    var phone = $('cPhone').value.trim();
    var ok = true;
    if (orderType() === 'delivery' && !$('cAddress').value.trim()) {
      $('cAddress').classList.add('invalid');
      $('addressErr').classList.add('show');
      ok = false;
    }
    if (!ok) return;

    var msg = buildMessage(phone);
    var url = S.waLink(msg);
    var appUrl = S.waAppLink(msg);
    window.__lastWaUrl = url;
    window.__lastWaAppUrl = appUrl;
    $('waFallback').href = url;

    try {
      localStorage.setItem(CUSTOMER_KEY, JSON.stringify({
        name: $('cName').value.trim(), phone: phone,
        address: $('cAddress').value.trim(), type: orderType()
      }));
    } catch (e) {}

    showView('sent');
    var appWindow = window.open(appUrl, '_blank');
    var onVisibilityChange = function () {
      if (document.hidden) {
        clearTimeout(fallbackTimer);
        document.removeEventListener('visibilitychange', onVisibilityChange);
      }
    };
    var fallbackTimer = setTimeout(function () {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (!document.hidden) {
        if (appWindow && !appWindow.closed) appWindow.location.href = url;
        else window.location.href = url;
      }
    }, 1500);
    document.addEventListener('visibilitychange', onVisibilityChange);
    cart = []; S.saveCart(cart); renderCart();
    $('cNotes').value = '';
  }

  /* ---------- ربط الأحداث ---------- */
  function bindUI() {
    window.addEventListener('scroll', function () {
      $('topbar').classList.toggle('stuck', window.pageYOffset > 6);
    }, { passive: true });

    $('heroCta').addEventListener('click', function () {
      var y = $('menuRoot').offsetTop - 120;
      window.scrollTo({ top: y < 0 ? 0 : y, behavior: 'smooth' });
    });
    $('cartBtn').addEventListener('click', openDrawer);
    $('cartFab').addEventListener('click', openDrawer);
    $('drawerClose').addEventListener('click', closeDrawer);
    $('sheetClose').addEventListener('click', closeSheet);
    $('scrim').addEventListener('click', function () { closeDrawer(); closeSheet(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeSheet(); closeDrawer(); }
    });

    $('sheetMinus').addEventListener('click', function () {
      if (sheetState.qty > 1) sheetState.qty--;
      $('sheetQty').textContent = sheetState.qty; updateSheetPrice();
    });
    $('sheetPlus').addEventListener('click', function () {
      if (sheetState.qty < 99) sheetState.qty++;
      $('sheetQty').textContent = sheetState.qty; updateSheetPrice();
    });
    $('sheetAdd').addEventListener('click', addFromSheet);

    $('searchInput').addEventListener('input', function (e) {
      query = e.target.value; renderMenu();
    });

    $('menuRoot').addEventListener('click', function (e) {
      var add = e.target.closest('[data-add]');
      if (add) {
        e.stopPropagation();
        var id = add.getAttribute('data-add');
        var p = cat.products.filter(function (x) { return x.id === id; })[0];
        if (!p) return;
        if (p.options && p.options.some(function (g) { return g.choices && g.choices.length; })) openSheet(id);
        else {
          var key = p.id + '|';
          var ex = cart.filter(function (i) { return i.key === key; })[0];
          if (ex) ex.qty++;
          else cart.push({ key: key, id: p.id, name: p.name, image: p.image || '', price: S.num(p.price), qty: 1, opts: [] });
          S.saveCart(cart); renderCart(); toast('اتضاف للسلة · ' + p.name, true);
        }
        return;
      }
      var open = e.target.closest('[data-open]');
      if (open) openSheet(open.getAttribute('data-open'));
    });

    $('cartList').addEventListener('click', function (e) {
      var inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]'), del = e.target.closest('[data-del]');
      if (inc) { cart[+inc.getAttribute('data-inc')].qty++; }
      else if (dec) {
        var i = +dec.getAttribute('data-dec');
        if (cart[i].qty > 1) cart[i].qty--; else cart.splice(i, 1);
      } else if (del) { cart.splice(+del.getAttribute('data-del'), 1); }
      else return;
      S.saveCart(cart); renderCart();
    });

    Array.prototype.forEach.call(document.querySelectorAll('input[name="orderType"]'), function (r) {
      r.addEventListener('change', function () {
        var t = orderType();
        $('addressField').hidden = t !== 'delivery';
        $('tableField').hidden = t !== 'dinein';
        renderCart();
      });
    });

    $('toCheckout').addEventListener('click', function () {
      showView('checkout');
      $('drawer').querySelector('.drawer-scroll:not([hidden])');
      setTimeout(function () { $('cPhone').focus({ preventScroll: true }); }, 260);
    });
    $('sendWa').addEventListener('click', sendOrder);
    $('cPhone').addEventListener('input', function () {
      $('cPhone').classList.remove('invalid');
    });
    $('cAddress').addEventListener('input', function () {
      $('cAddress').classList.remove('invalid'); $('addressErr').classList.remove('show');
    });
    $('newOrder').addEventListener('click', function () {
      closeDrawer();
      $('cPhone').value = ''; $('cNotes').value = '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    restoreCustomer();
  }

  function restoreCustomer() {
    try {
      var c = JSON.parse(localStorage.getItem(CUSTOMER_KEY) || 'null');
      if (!c) return;
      if (c.name) $('cName').value = c.name;
      if (c.phone) $('cPhone').value = c.phone;
      if (c.address) $('cAddress').value = c.address;
      if (c.type) {
        var r = document.querySelector('input[name="orderType"][value="' + c.type + '"]');
        if (r) { r.checked = true; r.dispatchEvent(new Event('change')); }
      }
    } catch (e) {}
  }

  var toastTimer;
  function toast(msg, ok) {
    var t = $('toast');
    t.querySelector('span').textContent = msg;
    t.classList.toggle('ok', !!ok);
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
