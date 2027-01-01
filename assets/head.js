/* Havi Hub website: loaded in <head>, before anything is drawn.
   The language: the one picked with the button during this visit, or else the
   first of the browser's languages that the site is written in (English if
   none). The style (CurseForge or Modrinth): the one picked during this visit. */
(function () {
  "use strict";
  var root = document.documentElement, l = null, s = null;
  try {
    var q = new URLSearchParams(location.search);
    if (/^(es|en|pt)$/.test(q.get("lang"))) sessionStorage.setItem("havihub-lang", q.get("lang"));
    if (q.get("style") === "curseforge" || q.get("style") === "modrinth") sessionStorage.setItem("havihub-style", q.get("style") === "modrinth" ? "mr" : "cf");
    l = sessionStorage.getItem("havihub-lang");
    s = sessionStorage.getItem("havihub-style");
    localStorage.removeItem("havihub-lang");
  } catch (e) { /* private mode */ }
  root.setAttribute("data-style", s === "mr" ? "mr" : "cf");
  if (!/^(es|en|pt)$/.test(l)) {
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    l = "en";
    for (var i = 0; i < list.length; i++) {
      var c = String(list[i]).slice(0, 2).toLowerCase();
      if (/^(es|en|pt)$/.test(c)) { l = c; break; }
    }
  }
  root.lang = l;
  root.classList.add("js");
})();
