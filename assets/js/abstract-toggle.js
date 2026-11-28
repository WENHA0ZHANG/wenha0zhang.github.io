/* ==========================================================================
   Collapsible abstracts

   On pages whose front matter sets `abstract_lines` (see
   _pages/publications.md), _includes/archive-single.html wraps every
   abstract in <div class="archive__item-abstract">. This script collapses
   the abstracts that run longer than that many lines and adds a
   "Show more" / "Show less" button. The clamping itself is done in CSS
   (bottom of _sass/_custom.scss).

   If this script does not run, nothing is collapsed: every abstract is
   simply shown in full.
   ========================================================================== */

(function () {
  'use strict';

  var LABEL_MORE = 'Show more';
  var LABEL_LESS = 'Show less';

  if (!document.querySelectorAll || !('classList' in document.documentElement)) {
    return;
  }

  var items = [];
  var nodes = document.querySelectorAll('.archive__item-abstract');

  for (var i = 0; i < nodes.length; i++) {
    var text = nodes[i].firstElementChild;
    if (text && text.tagName === 'P') {
      items.push(setUp(nodes[i], text, i + 1));
    }
  }

  if (!items.length) {
    return;
  }

  function setUp(el, text, n) {
    if (!text.id) {
      text.id = 'abstract-' + n;
    }

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'archive__item-abstract-toggle';
    button.setAttribute('aria-controls', text.id);
    button.hidden = true;
    el.appendChild(button);

    var item = { el: el, text: text, button: button, collapsible: false, expanded: false };
    button.addEventListener('click', function () {
      toggle(item);
    });
    return item;
  }

  function setClass(el, name, on) {
    if (on) {
      el.classList.add(name);
    } else {
      el.classList.remove(name);
    }
  }

  function render(item) {
    setClass(item.el, 'is-collapsible', item.collapsible);
    setClass(item.el, 'is-collapsed', item.collapsible && !item.expanded);
    item.button.hidden = !item.collapsible;
    item.button.setAttribute('aria-expanded', item.expanded ? 'true' : 'false');
    item.button.textContent = item.expanded ? LABEL_LESS : LABEL_MORE;
  }

  // Clamp each abstract, then check which ones actually lost text.
  // Abstracts the reader has opened are left alone.
  function measure(list) {
    var j;
    for (j = 0; j < list.length; j++) {
      if (!list[j].expanded) {
        list[j].el.classList.add('is-collapsed');
      }
    }
    for (j = 0; j < list.length; j++) {
      if (!list[j].expanded) {
        list[j].collapsible = list[j].text.scrollHeight - list[j].text.clientHeight > 1;
      }
    }
    for (j = 0; j < list.length; j++) {
      render(list[j]);
    }
  }

  function toggle(item) {
    item.expanded = !item.expanded;
    if (item.expanded) {
      render(item);
    } else {
      measure([item]);
      keepInView(item);
    }
  }

  // After closing a long abstract, its paper may have ended up above the
  // screen; scroll back so it sits just below the fixed top bar.
  function keepInView(item) {
    var target = (item.el.closest && item.el.closest('.archive__item')) || item.el;
    var masthead = document.querySelector('.masthead');
    var offset = masthead ? masthead.getBoundingClientRect().bottom : 0;
    var top = target.getBoundingClientRect().top;
    if (top < offset) {
      window.scrollBy(0, top - offset - 16);
    }
  }

  // Line breaks change with the window width and once the web fonts load.
  var lastWidth = 0;
  var resizeTimer;

  function update() {
    lastWidth = document.documentElement.clientWidth;
    measure(items);
  }

  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (document.documentElement.clientWidth !== lastWidth) {
        update();
      }
    }, 150);
  });
  window.addEventListener('load', update);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(update);
  }

  update();
})();
