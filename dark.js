(function (cfg) {
  cfg = cfg || {};
  // «Выключено» в положении кнопки: полностью отключаем оформление и переключатель
  if (cfg.side === 'off') return;
  var root = document.documentElement, saved = null;
  var colorSchemes = ['classic', 'jreviews', 'github', 'dracula', 'nord', 'onedark', 'tokyonight', 'catppuccin'];
  var colorScheme = colorSchemes.indexOf(cfg.colorScheme) >= 0 ? cfg.colorScheme : 'classic';
  root.setAttribute('data-dm-scheme', colorScheme);
  root.setAttribute('data-dm-rating-light', cfg.ratingColorLight === 'orange' ? 'orange' : 'green');
  root.setAttribute('data-dm-rating-dark', cfg.ratingColorDark === 'orange' ? 'orange' : 'green');
  var sel = '.jrStyles,[data-theme-brand],.jrDialog,.jrAutoComplete,.jr-datepicker';
  try { saved = localStorage.getItem('rateDark'); } catch (e) {}
  var dark = saved ? saved === '1'
    : cfg.mode === 'dark' || (cfg.mode === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  var cardInfoLayout = cfg.cardInfoLayout === 'below' ? 'below' : 'inline';
  var buttonsVariant = ['single', 'compact', 'ghost', 'grid'].indexOf(cfg.buttonsVariant) >= 0 ? cfg.buttonsVariant : 'single';
  root.setAttribute('data-dm-buttons', buttonsVariant);
  var replyAutoClose = parseInt(cfg.replyAutoClose, 10);
  if (isNaN(replyAutoClose) || replyAutoClose < 0) replyAutoClose = 0;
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

  // Переносим значки статистики (просмотры, видео, фото, избранное) в одну строку с рейтингом
  var statIcons = '.jrIconGraph,.jrIconVideo,.jrIconVideos,.jrIconPhoto,.jrIconPhotos,.jrIconAudio,.jrIconAttachment,.jrIconAttachments,.jrIconFavorite';
  function statContainer(ratings) {
    var next = ratings.nextElementSibling;
    if (next && next.matches && next.matches('.jrListingInfo,.jrInfoIcons')) return next;
    var parent = ratings.parentElement;
    if (parent && parent.matches && parent.matches('.jrListingInfo,.jrInfoIcons')) return parent;
    if (parent && parent.nextElementSibling && parent.nextElementSibling.matches && parent.nextElementSibling.matches('.jrListingInfo,.jrInfoIcons')) return parent.nextElementSibling;
    var wrap = parent && parent.closest ? parent.closest('.jrListingContent,.jrCardRating,.jrListItem,.jrListingInfoContainer,.jrCardView') : null;
    if (wrap) {
      var candidates = wrap.querySelectorAll('.jrListingInfo,.jrInfoIcons');
      for (var i = 0; i < candidates.length; i++) {
        if (candidates[i].querySelector(statIcons)) return candidates[i];
      }
    }
    return null;
  }
  function markInfoStats(info) {
    info.querySelectorAll('span').forEach(function (span) {
      if (span.classList.contains('dm-rating-stat')) return;
      for (var i = 0; i < span.children.length; i++) {
        if (span.children[i].matches && span.children[i].matches(statIcons)) {
          span.classList.add('dm-rating-stat');
          break;
        }
      }
    });
  }
  function arrangeRatingInfo(ratings) {
    if (!ratings) return;
    var info = statContainer(ratings);
    if (!info) return;
    // В списках расположение не меняем: только оформляем значки в строке метаданных
    if (ratings.closest && ratings.closest('.jrListings')) {
      markInfoStats(info);
      return;
    }
    // В карточке: настройка «Снизу под звёздами» оставляет исходное расположение
    if (cardInfoLayout === 'below') {
      markInfoStats(info);
      return;
    }
    var moved = [];
    Array.prototype.slice.call(info.children).forEach(function (child) {
      if (child.tagName === 'SPAN' && child.querySelector(statIcons)) {
        child.classList.add('dm-rating-stat');
        moved.push(child);
      }
    });
    if (moved.length) {
      var first = moved.shift();
      ratings.appendChild(first);
      if (moved.length) {
        var media = document.createElement('span');
        media.className = 'dm-rating-media';
        moved.forEach(function (node) { media.appendChild(node); });
        ratings.appendChild(media);
      }
      ratings.classList.add('dm-rating-row');
      if (info !== ratings.parentElement) {
        info.classList.toggle('dm-info-empty', !info.children.length && !info.textContent.trim());
      }
    }
  }
  function arrangeInfoIcons(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.matches('.jrOverallRatings')) arrangeRatingInfo(node);
    node.querySelectorAll('.jrOverallRatings').forEach(arrangeRatingInfo);
    var info = node.closest ? node.closest('.jrListingInfo,.jrInfoIcons') : null;
    if (info) {
      var ratings = info.querySelector('.jrOverallRatings');
      if (!ratings) {
        var prev = info.previousElementSibling;
        if (prev && prev.matches('.jrOverallRatings')) ratings = prev;
        else if (prev && prev.querySelector) ratings = prev.querySelector('.jrOverallRatings');
      }
      if (!ratings) {
        var scope = info.closest('.jrListingContent,.jrCardRating,.jrListItem,.jrListingInfoContainer') || info.parentNode;
        ratings = scope ? scope.querySelector('.jrOverallRatings') : null;
      }
      if (ratings) arrangeRatingInfo(ratings);
    }
  }

  // JReviews listing action buttons: compact variant + overflow "More" dropdown
  var MORE_ICON = '<svg class="dm-more-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="19" cy="12" r="1.8" fill="currentColor"/></svg>';
  function moreText() {
    var v = cfg.moreLabel;
    return typeof v === 'string' && v && v.indexOf('PLG_SYSTEM_RATEDARK_') !== 0 ? v : 'More';
  }
  function buttonText(btn) {
    if (!btn) return '';
    var manage = btn.querySelector('.jrManageText');
    if (manage && manage.textContent.trim()) return manage.textContent.trim();
    var spans = btn.querySelectorAll('span');
    for (var i = 0; i < spans.length; i++) {
      if (spans[i].className && /jrIcon/.test(spans[i].className)) continue;
      var t = (spans[i].textContent || '').trim();
      if (t) return t;
    }
    return (btn.textContent || '').trim();
  }
  function setupButtons(bar) {
    if (!bar || buttonsVariant !== 'compact') return;
    var more = null, i;
    for (i = 0; i < bar.children.length; i++) {
      if (bar.children[i].classList && bar.children[i].classList.contains('dm-more')) { more = bar.children[i]; break; }
    }
    var menu = more ? more.querySelector('.dm-more-menu') : null;
    var keep = '.jrManage,.jrAddMedia,.jr-review-add,.jrInquiryButton,.jrFavoriteButton';
    var overflow = [];
    Array.prototype.slice.call(bar.children).forEach(function (child) {
      if (child === more || !child.matches) return;
      if (child.matches(keep)) {
        var label = buttonText(child);
        if (label) {
          if (!child.getAttribute('title')) child.setAttribute('title', label);
          if (!child.getAttribute('aria-label') && !child.classList.contains('jrBlue')) child.setAttribute('aria-label', label);
        }
      } else if (child.matches('.jrButton') || (child.querySelector && child.querySelector('.jrButton'))) {
        overflow.push(child);
      }
    });
    if (overflow.length) {
      if (!more) {
        more = document.createElement('div');
        more.className = 'dm-more';
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dm-more-btn jrButton';
        btn.setAttribute('aria-haspopup', 'true');
        btn.setAttribute('aria-expanded', 'false');
        var lbl = moreText();
        btn.title = lbl;
        btn.setAttribute('aria-label', lbl);
        btn.innerHTML = MORE_ICON;
        var span = document.createElement('span');
        span.textContent = lbl;
        btn.appendChild(span);
        menu = document.createElement('div');
        menu.className = 'dm-more-menu';
        menu.setAttribute('role', 'menu');
        more.appendChild(btn);
        more.appendChild(menu);
        bar.appendChild(more);
      }
      overflow.forEach(function (node) {
        node.classList.add('dm-more-item');
        menu.appendChild(node);
      });
    }
  }
  function enhanceButtons(node) {
    if (!node || node.nodeType !== 1) return;
    var bars = '.jrListingButtons,.jrListingActions,.jrReviewButtons,.jrDiscussionFooter';
    if (node.matches && node.matches(bars)) setupButtons(node);
    if (node.closest) {
      var bar = node.closest(bars);
      if (bar) setupButtons(bar);
    }
    if (node.querySelectorAll) node.querySelectorAll(bars).forEach(setupButtons);
  }
  function closeMore(except) {
    document.querySelectorAll('.dm-more.dm-open').forEach(function (m) {
      if (m === except) return;
      m.classList.remove('dm-open');
      var b = m.querySelector('.dm-more-btn');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    var btn = t && t.closest ? t.closest('.dm-more-btn') : null;
    var item = t && t.closest ? t.closest('.dm-more-menu') : null;
    if (btn) {
      e.preventDefault();
      var more = btn.parentNode;
      var open = !more.classList.contains('dm-open');
      closeMore(more);
      more.classList.toggle('dm-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    } else if (item) {
      closeMore(null);
    } else {
      closeMore(null);
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.keyCode === 27) closeMore(null);
  });

  // JReviews jQuery UI reply/report dialogs: mark action windows and success state
  var actionDialogSel = '#jr-owner-reply, #owner-reply-text, #jr-form-report, #jr-report-text, .jrReportForm, .jr-form-comment-outer, form[id^="jr-form-comment-"]';
  var actionFormSel = '#owner-reply-text, #jr-form-report textarea, #jr-report-text, .jr-form-comment-outer textarea, form[id^="jr-form-comment-"] textarea';
  var reportDialogSel = '#jr-form-report, #jr-report-text, .jrReportForm';
  function clearReplyTimer(d) {
    if (d && d._dmReplyCloseTimer) {
      clearTimeout(d._dmReplyCloseTimer);
      d._dmReplyCloseTimer = 0;
    }
  }
  function scheduleReplyClose(d) {
    if (!replyAutoClose || !d.isConnected || d._dmReplyCloseTimer) return;
    d._dmReplyCloseTimer = setTimeout(function () {
      d._dmReplyCloseTimer = 0;
      if (!d.isConnected || !d.classList.contains('dm-reply-success')) return;
      if (getComputedStyle(d).display === 'none') return;
      var closeBtn = d.querySelector('.ui-dialog-titlebar-close');
      if (closeBtn) {
        closeBtn.click();
        return;
      }
      if (window.jQuery) {
        var content = d.querySelector('.jr-dialog, .jrDialogContent, .ui-dialog-content');
        if (content) window.jQuery(content).dialog('close');
      }
    }, replyAutoClose * 1000);
  }
  function updateReplyDialog(d) {
    if (!d || !d.classList || !d.classList.contains('jrDialog')) return;
    var isAction = d.classList.contains('dm-reply-dialog')
      || (d.querySelector && d.querySelector(actionDialogSel));
    if (!isAction) return;
    d.classList.add('dm-reply-dialog');
    var isReport = d.classList.contains('dm-report-dialog')
      || (d.querySelector && d.querySelector(reportDialogSel));
    if (isReport) d.classList.add('dm-report-dialog');
    var hasForm = d.querySelector && d.querySelector(actionFormSel);
    if (hasForm) {
      clearReplyTimer(d);
      d.classList.remove('dm-reply-success');
    } else {
      var content = d.querySelector('.jrDialogContent, .ui-dialog-content');
      if (content && (content.textContent || '').trim()) {
        d.classList.add('dm-reply-success');
        scheduleReplyClose(d);
      } else {
        clearReplyTimer(d);
        d.classList.remove('dm-reply-success');
      }
    }
  }
  function markRequiredLabels(d) {
    if (!d || !d.querySelectorAll) return;
    d.querySelectorAll('label').forEach(function (label) {
      if (label.querySelector('.dm-req')) return;
      var nodes = label.childNodes;
      for (var i = nodes.length - 1; i >= 0; i--) {
        var n = nodes[i];
        if (n.nodeType === 3 && n.nodeValue && n.nodeValue.indexOf('*') >= 0) {
          var idx = n.nodeValue.lastIndexOf('*');
          var after = n.splitText(idx + 1);
          n.nodeValue = n.nodeValue.slice(0, idx);
          var star = document.createElement('span');
          star.className = 'dm-req';
          star.textContent = '*';
          label.insertBefore(star, after);
          break;
        }
      }
    });
  }
  function processDialog(d) {
    if (!d || !d.classList || !d.classList.contains('jrDialog')) return;
    markRequiredLabels(d);
    updateReplyDialog(d);
  }
  function enhanceDialogs(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.matches && node.matches('.ui-dialog.jrDialog')) processDialog(node);
    if (node.closest) {
      var d = node.closest('.ui-dialog.jrDialog');
      if (d) processDialog(d);
    }
    if (node.querySelectorAll) node.querySelectorAll('.ui-dialog.jrDialog').forEach(processDialog);
  }

  function apply(node) {
    if (node.nodeType !== 1) return;
    if (overall) {
      if (node.matches(overall)) enlarge(node);
      node.querySelectorAll(overall).forEach(enlarge);
    }
    if (node.matches(sel)) set(node);
    node.querySelectorAll(sel).forEach(set);
    arrangeInfoIcons(node);
    enhanceButtons(node);
    enhanceDialogs(node);
  }

  // Следим с самого начала разбора страницы: блоки JReviews получают тему до отрисовки
  new MutationObserver(function (list) {
    list.forEach(function (m) {
      m.addedNodes.forEach(apply);
      if (m.target && m.target.nodeType === 1) enhanceDialogs(m.target);
    });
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
