
window.ASL_MATHJAX = "pagella";
window.ASL_MATHJAX_3D = false;
window.ASL_MATHJAX_FILES = {"aslfont/svg.js": "assets/mathjax-pagella.e2680d870353.js", "aslfont/svg/dynamic/PUA.js": "assets/mathjax-pagella-PUA.054026848ea9.js", "aslfont/svg/dynamic/accents-b-i.js": "assets/mathjax-pagella-accents-b-i.94249c3f6d5f.js", "aslfont/svg/dynamic/accents.js": "assets/mathjax-pagella-accents.3415989b4654.js", "aslfont/svg/dynamic/arrows.js": "assets/mathjax-pagella-arrows.1464c9be7d90.js", "aslfont/svg/dynamic/calligraphic.js": "assets/mathjax-pagella-calligraphic.16c078d4414a.js", "aslfont/svg/dynamic/double-struck.js": "assets/mathjax-pagella-double-struck.e4ea78193661.js", "aslfont/svg/dynamic/fraktur.js": "assets/mathjax-pagella-fraktur.5df37635e0e1.js", "aslfont/svg/dynamic/latin-b.js": "assets/mathjax-pagella-latin-b.4ed450360d75.js", "aslfont/svg/dynamic/latin-bi.js": "assets/mathjax-pagella-latin-bi.eb7ca46396d7.js", "aslfont/svg/dynamic/latin-i.js": "assets/mathjax-pagella-latin-i.d57b7450668a.js", "aslfont/svg/dynamic/latin.js": "assets/mathjax-pagella-latin.ff23e1eac8fb.js", "aslfont/svg/dynamic/monospace.js": "assets/mathjax-pagella-monospace.894575d1d67f.js", "aslfont/svg/dynamic/sans-serif.js": "assets/mathjax-pagella-sans-serif.f224cbf39232.js", "aslfont/svg/dynamic/script.js": "assets/mathjax-pagella-script.dde290d3684b.js", "aslfont/svg/dynamic/shapes.js": "assets/mathjax-pagella-shapes.f5f621ee09a2.js", "aslfont/svg/dynamic/stretchy.js": "assets/mathjax-pagella-stretchy.6a438771a810.js", "aslfont/svg/dynamic/symbols-b-i.js": "assets/mathjax-pagella-symbols-b-i.dfacb862eef9.js", "aslfont/svg/dynamic/symbols.js": "assets/mathjax-pagella-symbols.6fd0ae809db7.js", "aslfont/svg/dynamic/variants.js": "assets/mathjax-pagella-variants.9d630658969e.js", "asltex/html.js": "assets/mathjax-html.a647d13d009d.js", "asltex/boldsymbol.js": "assets/mathjax-boldsymbol.baaabd9fb430.js", "asltex/color.js": "assets/mathjax-color.f569ebbf5372.js", "asltex/cancel.js": "assets/mathjax-cancel.9ff91ff84d97.js", "asltex/enclose.js": "assets/mathjax-enclose.5301d91e2e7d.js"};
window.MathJax = {
  loader: {
    load: ["[tex]/html", "[tex]/boldsymbol", "[tex]/color", "[tex]/cancel"],
    paths: {'mathjax-pagella': 'aslfont', tex: 'asltex'},
    require: function (url) {
      var key = url.replace(/^.*?(aslfont|asltex)\//, '$1/'), src = window.ASL_MATHJAX_FILES[key];
      if (src === undefined) return Promise.reject(new Error('not shipped: ' + url));
      return new Promise(function (ok, fail) {
        var s = document.createElement('script');
        s.src = src; s.onload = function () { ok(); }; s.onerror = function () { fail(new Error('could not load ' + src)); };
        document.head.appendChild(s);
      });
    },
  },
  tex: {packages: {'[+]': ["html", "boldsymbol", "color", "cancel"], '[-]': ['autoload', 'require']},
        inlineMath: [['$', '$'], ['\\(', '\\)']], displayMath: [['$$', '$$'], ['\\[', '\\]']],
        processEscapes: true},
  output: {font: 'mathjax-pagella', displayOverflow: 'overflow', mtextInheritFont: true},
  svg: {fontCache: 'local'},
  options: {enableMenu: false, enableEnrichment: false, enableSpeech: false, enableBraille: false,
            enableExplorer: false, enableComplexity: false, a11y: {speech: false, braille: false}},
  startup: {typeset: false},
};
