/* ============================================================
   ضغط وتصغير الصور داخل المتصفح قبل استخدامها
   ============================================================ */
(function () {
  'use strict';
  var CFG = window.MENU_CONFIG || {};
  var MAX_SIZE = CFG.imageMaxSize || 900;
  var MAX_KB = CFG.imageMaxKB || 90;

  function loadBitmap(file) {
    if (window.createImageBitmap) {
      return createImageBitmap(file, { imageOrientation: 'from-image' }).catch(function () {
        return createImageBitmap(file);
      }).catch(function () { return viaImg(file); });
    }
    return viaImg(file);
  }
  function viaImg(file) {
    return new Promise(function (res, rej) {
      var img = new Image();
      var url = URL.createObjectURL(file);
      img.onload = function () { URL.revokeObjectURL(url); res(img); };
      img.onerror = function () { URL.revokeObjectURL(url); rej(new Error('مش قادر أقرا الصورة')); };
      img.src = url;
    });
  }
  function bytesOf(dataUrl) {
    var i = dataUrl.indexOf(',');
    var b64 = dataUrl.slice(i + 1);
    var pad = b64.endsWith('==') ? 2 : b64.endsWith('=') ? 1 : 0;
    return Math.round(b64.length * 3 / 4 - pad);
  }
  function supportsWebp() {
    try {
      var c = document.createElement('canvas'); c.width = c.height = 1;
      return c.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    } catch (e) { return false; }
  }
  var WEBP = supportsWebp();

  function draw(bmp, w, h, flatten) {
    var canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    var ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    if (flatten) { ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h); }
    ctx.drawImage(bmp, 0, 0, w, h);
    return canvas;
  }

  /* يرجع {dataUrl, bytes, originalBytes, width, height, saved} */
  function compress(file, opts) {
    opts = opts || {};
    var maxSize = opts.maxSize || MAX_SIZE;
    var maxKB = opts.maxKB || MAX_KB;
    var keepAlpha = !!opts.keepAlpha;      /* للّوجو */
    var mime = (keepAlpha || !WEBP) ? 'image/jpeg' : 'image/webp';
    if (keepAlpha && !WEBP) mime = 'image/png';
    return loadBitmap(file).then(function (bmp) {
      var w0 = bmp.width || bmp.naturalWidth;
      var h0 = bmp.height || bmp.naturalHeight;
      if (!w0 || !h0) throw new Error('مش قادر أقرا أبعاد الصورة');
      var scale = Math.min(1, maxSize / Math.max(w0, h0));
      var w = Math.max(1, Math.round(w0 * scale));
      var h = Math.max(1, Math.round(h0 * scale));
      var quality = 0.72;
      var dataUrl = '', bytes = 0, tries = 0;
      do {
        var canvas = draw(bmp, w, h, !keepAlpha && mime === 'image/jpeg');
        dataUrl = canvas.toDataURL(mime, quality);
        bytes = bytesOf(dataUrl);
        tries++;
        if (bytes > maxKB * 1024) {
          if (quality > 0.45) quality -= 0.12;
          else { w = Math.round(w * 0.82); h = Math.round(h * 0.82); quality = 0.62; }
        }
      } while (bytes > maxKB * 1024 && tries < 8);
      if (bmp.close) bmp.close();
      return {
        dataUrl: dataUrl, bytes: bytes, originalBytes: file.size || 0,
        width: w, height: h, mime: mime,
        savedPct: file.size ? Math.max(0, Math.round((1 - bytes / file.size) * 100)) : 0
      };
    });
  }

  function human(bytes) {
    if (!bytes) return '0 KB';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' KB';
    return (bytes / 1024 / 1024).toFixed(1) + ' MB';
  }

  window.ImageTool = { compress: compress, human: human, supportsWebp: function () { return WEBP; } };
})();
