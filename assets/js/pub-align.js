// Vertically center each publication's thumbnail against its header text
// (title -> buttons), ignoring the Bib/Abs panels below. Centering with CSS
// (align-items: center) makes the image jump whenever a panel opens or closes,
// because the text column changes height. Here the offset depends only on the
// header, so toggling Bib leaves the image where it is.
(function () {
  var desktop = window.matchMedia("(min-width: 576px)");

  function align(row) {
    var fig = row.querySelector(".abbr figure, .abbr .preview");
    var col = row.querySelector(".abbr + div");
    var title = col && col.querySelector(".title");
    var links = col && col.querySelector(".links");
    if (!fig || !title || !links) return;

    var pad = "";
    var margin = "";
    // Pin the figure to the top of the row (inline, so a stale cached stylesheet
    // with align-items: center cannot re-center it when a panel opens).
    var alignItems = desktop.matches ? "flex-start" : "";
    if (row.style.alignItems !== alignItems) row.style.alignItems = alignItems;
    if (desktop.matches) {
      var headerH = links.getBoundingClientRect().bottom - title.getBoundingClientRect().top;
      var diff = fig.getBoundingClientRect().height - headerH;
      if (diff > 0) pad = Math.round(diff / 2) + "px";
      else margin = Math.round(-diff / 2) + "px";
    }
    if (col.style.paddingTop !== pad) col.style.paddingTop = pad;
    if (fig.style.marginTop !== margin) fig.style.marginTop = margin;
  }

  function init() {
    var rows = document.querySelectorAll(".publications ol.bibliography li > .row");
    var alignAll = function () {
      rows.forEach(align);
    };
    alignAll();
    if ("ResizeObserver" in window) {
      var ro = new ResizeObserver(function (entries) {
        entries.forEach(function (e) {
          align(e.target.closest(".row"));
        });
      });
      rows.forEach(function (row) {
        var col = row.querySelector(".abbr + div");
        if (col) ro.observe(col);
      });
    }
    window.addEventListener("resize", alignAll);
    window.addEventListener("load", alignAll);
    if (desktop.addEventListener) desktop.addEventListener("change", alignAll);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
