/* Shared behaviors for the CSS Components example pages.
   Handles: explicit theme switching and collapsible menu groups. */
(function () {
  'use strict';

  var root = document.documentElement;

  function currentTheme() {
    var fromUrl = new URLSearchParams(location.search).get('theme');
    return fromUrl || localStorage.getItem('demo-theme') || 'light';
  }

  function apply(name, propagate) {
    root.setAttribute('data-theme', name);
    try {
      localStorage.setItem('demo-theme', name);
    } catch (e) { /* private mode */ }
    document.querySelectorAll('[data-set-theme]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-set-theme') === name);
    });
    if (propagate) {
      document.querySelectorAll('iframe[name="demo-frame"]').forEach(function (frame) {
        var url = new URL(frame.src, location.href);
        url.searchParams.set('theme', name);
        frame.src = url.toString();
      });
    }
  }

  var urlTheme = new URLSearchParams(location.search).get('theme');
  apply(urlTheme || currentTheme(), false);

  document.addEventListener('click', function (event) {
    var btn = event.target.closest('[data-set-theme]');
    if (btn) {
      apply(btn.getAttribute('data-set-theme'), true);
    }
  });

  /* Collapsible menu groups (menu.css): a heading button shows or hides
     the list it controls. */
  document.addEventListener('click', function (event) {
    var heading = event.target.closest('.menu-vertical button.menu-heading[aria-controls]');
    if (!heading) return;
    var list = document.getElementById(heading.getAttribute('aria-controls'));
    if (!list) return;
    var expanded = heading.getAttribute('aria-expanded') !== 'true';
    heading.setAttribute('aria-expanded', String(expanded));
    list.hidden = !expanded;
  });

  /* Report page name to the parent hub so it can highlight the active menu item. */
  if (window.parent !== window && location.pathname) {
    window.addEventListener('DOMContentLoaded', function () {
      window.parent.postMessage({ demoPage: location.pathname.split('/').pop() }, '*');
    });
  }
})();
