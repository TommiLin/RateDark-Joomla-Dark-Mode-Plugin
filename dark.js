(function (cfg) {
  cfg = cfg || {};
  var root = document.documentElement, saved = null;
  root.setAttribute('data-dm-rating-light', cfg.ratingColorLight === 'orange' ? 'orange' : 'green');
  root.setAttribute('data-dm-rating-dark', cfg.ratingColorDark === 'orange' ? 'orange' : 'green');
  var sel = '.jrStyles,[data-theme-brand],.jrDialog,.jrAutoComplete,.jr-datepicker';
  try { saved = localStorage.getItem('rateDark'); } catch (e) {}
  var dark = saved ? saved === '1'
    : cfg.mode === 'dark' || (cfg.mode === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  root.classList.toggle('dm', dark);
  root.setAttribute('data-bs-theme', dark ? 'dark' : 'light');

  function set(el) {
    var v = dark ? 'dark' : 'light';
    if (el.getAttribute('data-theme') !== v) el.setAttribute('data-theme', v);
  }

  // Увеличение звёзд рейтинга JReviews в списке (отключается в настройках плагина)
  var enlargeStars = !(cfg.enlarge === false || cfg.enlarge === 0 || cfg.enlarge === '0');
  var overall = enlargeStars ? '.jrOverallUser,.jrOverallEditor' : '';
  function enlarge(el) { el.classList.add('jrRatingsLarge'); }
  function apply(node) {
    if (node.nodeType !== 1) return;
    if (overall) {
      if (node.matches(overall)) enlarge(node);
      node.querySelectorAll(overall).forEach(enlarge);
    }
    if (node.matches(sel)) set(node);
    node.querySelectorAll(sel).forEach(set);
  }

  // Следим с самого начала разбора страницы: блоки JReviews получают тему до отрисовки
  new MutationObserver(function (list) {
    list.forEach(function (m) { m.addedNodes.forEach(apply); });
  }).observe(root, { childList: true, subtree: true });

  // Иконки переключателя день/ночь
  var SUN = '<svg class="dm-icon dm-sun" viewBox="0 0 24 24" aria-hidden="true">'
    + '<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/>'
    + '<path d="M12 2.6v2.5M12 18.9v2.5M2.6 12h2.5M18.9 12h2.5M5.4 5.4l1.7 1.7M16.9 16.9l1.7 1.7M18.6 5.4l-1.7 1.7M7.1 16.9l-1.7 1.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
    + '</svg>';
  var MOON = '<svg class="dm-icon dm-moon" viewBox="0 0 24 24" aria-hidden="true">'
    + '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>'
    + '<path d="M18.8 3.7l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6z" fill="currentColor"/>'
    + '<circle cx="20.2" cy="9.6" r=".7" fill="currentColor"/>'
    + '</svg>';

  function start() {
    apply(document.body);
    // Карточка Google Auth: ближайший к ссылке/форме блок с фоном
    document.querySelectorAll('[href*="googleauth"],[action*="googleauth"],[value="googleauth"]').forEach(function (el) {
      for (var n = el.parentElement; n && n !== document.body; n = n.parentElement) {
        if (!/rgba\(0, 0, 0, 0\)|transparent/.test(getComputedStyle(n).backgroundColor)) {
          if (!n.matches('.tm-page,[class*="uk-section"]')) n.classList.add('dm-card');
          break;
        }
      }
    });

    var b = document.createElement('button');
    b.id = 'dm-toggle';
    b.type = 'button';
    b.setAttribute('role', 'switch');
    var toggleSize = cfg.size === 'small' ? 'small' : (cfg.size === 'large' || cfg.size === 'normal' ? 'large' : 'medium');
    b.setAttribute('data-size', toggleSize);
    var sticky = cfg.sticky === true || cfg.sticky === 1 || cfg.sticky === '1';
    b.setAttribute('data-sticky', sticky ? 'true' : 'false');
    b.style[cfg.side === 'left' ? 'left' : 'right'] = '16px';

    function text(value, fallback) {
      return typeof value === 'string' && value && value.indexOf('PLG_SYSTEM_RATEDARK_') !== 0 ? value : fallback;
    }
    var menuModes = ['item', 'item_right', 'bottom', 'hide'];
    var menuMode = menuModes.indexOf(cfg.menuMode) >= 0 ? cfg.menuMode : 'item';
    var menuApplied = null, menuHolder = null;
    var title = text(cfg.toggle, 'Toggle dark mode');
    b.title = title;
    b.setAttribute('aria-label', title);

    var track = document.createElement('span');
    track.className = 'dm-track';
    var knob = document.createElement('span');
    knob.className = 'dm-knob';
    knob.innerHTML = SUN + MOON;
    track.appendChild(knob);
    b.appendChild(track);

    // Выравнивание по вертикальному центру видимой шапки YOOtheme (десктоп и мобильная)
    function alignToHeader() {
      b.style.removeProperty('--dm-top');
      var selectors = ['.tm-headerbar', 'header.tm-header .uk-navbar-container', 'header.tm-header-mobile .uk-navbar-container', 'header.tm-header', 'header.tm-header-mobile'];
      var best = null, bestH = 0;
      for (var i = 0; i < selectors.length; i++) {
        var nodes = document.querySelectorAll(selectors[i]);
        for (var j = 0; j < nodes.length; j++) {
          var el = nodes[j], cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden') continue;
          var r = el.getBoundingClientRect();
          if (r.height < 24 || r.height > 200) continue;
          var docTop = r.top + (window.pageYOffset || document.documentElement.scrollTop || 0);
          if (docTop < -1 || docTop > 12) continue;
          if (r.height > bestH) { bestH = r.height; best = { top: docTop, height: r.height }; }
        }
        if (best) break;
      }
      if (!best) return;
      var top = Math.round(best.top + (best.height - b.offsetHeight) / 2);
      if (top >= 0) b.style.setProperty('--dm-top', top + 'px');
    }

    // Поведение переключателя при открытом мобильном меню YOOtheme (uk-offcanvas)
    function menuInfo(el) {
      if (!el || !el.classList || !el.classList.contains('uk-open')) return null;
      var bar = el.querySelector('.uk-offcanvas-bar');
      if (!bar || bar.offsetWidth === 0) return null;
      var cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') return null;
      return { root: el, bar: bar };
    }

    function findOpenMenu() {
      var info = menuInfo(document.querySelector('#tm-dialog-mobile.uk-offcanvas.uk-open'));
      if (info) return info;
      var nodes = document.querySelectorAll('.uk-offcanvas.uk-open');
      for (var i = 0; i < nodes.length; i++) {
        info = menuInfo(nodes[i]);
        if (info) return info;
      }
      return null;
    }

    function applyMenu(mode, info) {
      b.setAttribute('data-menu-mode', mode);
      if (mode === 'hide') return;
      if (mode === 'bottom') {
        var holder = document.createElement('div');
        holder.className = 'dm-menu-panel dm-menu-panel-bottom';
        holder.appendChild(b);
        menuHolder = holder;
        info.bar.appendChild(holder);
        return;
      }
      // В одну линию с крестиком закрытия (слева или справа); увеличиваем область нажатия
      var close = info.bar.querySelector('.uk-offcanvas-close');
      b.style.removeProperty('--dm-menu-right');
      if (close) {
        var cr = close.getBoundingClientRect(), br = info.bar.getBoundingClientRect();
        if (cr.height > 0 && br.width > 0) {
          var closeCenter = Math.round(cr.top + cr.height / 2 - br.top);
          if (closeCenter > 0) b.style.setProperty('--dm-menu-top', closeCenter + 'px');
          if (mode === 'item_right') {
            // 12px между кликабельными областями переключателя и крестика
            var padRight = br.left + info.bar.clientLeft + info.bar.clientWidth;
            var right = Math.round(padRight - cr.left) + 12;
            b.style.setProperty('--dm-menu-right', right + 'px');
          }
        }
      }
      info.bar.classList.add('dm-menu-inline');
      info.bar.insertBefore(b, info.bar.firstChild);
    }

    function clearMenu() {
      document.querySelectorAll('.uk-offcanvas-bar.dm-menu-inline').forEach(function (el) {
        el.classList.remove('dm-menu-inline');
      });
      if (menuHolder && menuHolder.parentNode) menuHolder.parentNode.removeChild(menuHolder);
      menuHolder = null;
      if (b.parentNode !== document.body) document.body.appendChild(b);
      b.removeAttribute('data-menu-mode');
      b.style.removeProperty('--dm-menu-top');
      b.style.removeProperty('--dm-menu-right');
      menuApplied = null;
      alignToHeader();
    }

    function syncMenu() {
      var info = findOpenMenu();
      if (!info) {
        if (menuApplied) clearMenu();
        return;
      }
      if (menuApplied !== menuMode) {
        if (menuApplied) clearMenu();
        applyMenu(menuMode, info);
        menuApplied = menuMode;
      }
    }

    function state() {
      b.setAttribute('aria-checked', dark ? 'true' : 'false');
    }
    state();
    b.onclick = function () {
      dark = !dark;
      root.classList.toggle('dm', dark);
      root.setAttribute('data-bs-theme', dark ? 'dark' : 'light');
      apply(document.body);
      state();
      try { localStorage.setItem('rateDark', dark ? '1' : '0'); } catch (e) {}
    };
    document.body.appendChild(b);
    alignToHeader();
    document.querySelectorAll('.uk-offcanvas').forEach(function (el) {
      new MutationObserver(syncMenu).observe(el, { attributes: true, attributeFilter: ['class'] });
    });
    syncMenu();
    window.addEventListener('resize', function () {
      alignToHeader();
      syncMenu();
    });
    window.addEventListener('load', alignToHeader);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})(window.rateDark);
