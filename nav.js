/* ============================================================
   PG Creatives - shared navigation
   The nav markup is written directly into every page, so it always
   renders even when scripts are blocked. This file adds the mobile
   menu behaviour, and injects the nav only if a page still has an
   older cached copy without the static markup.
   ============================================================ */
(function () {
  "use strict";

  var pages = [
    { label: "Home", href: "index.html" },
    { label: "Gallery", href: "gallery.html" },
    { label: "About Us", href: "aboutUs.html" },
    { label: "Pricing", href: "pricing.html" },
    { label: "Promotions", href: "promotions.html" },
  ];

  var nav = document.getElementById("site-nav");

  if (!nav) {
    var currentFile = window.location.pathname.split("/").pop().toLowerCase();
    if (!currentFile) {
      currentFile = "index.html";
    }

    var links = pages
      .map(function (page) {
        var active = page.href.toLowerCase() === currentFile;
        return (
          '<a href="' +
          page.href +
          '"' +
          (active ? ' class="is-active" aria-current="page"' : "") +
          ">" +
          page.label +
          "</a>"
        );
      })
      .join("");

    nav = document.createElement("nav");
    nav.id = "site-nav";
    nav.setAttribute("aria-label", "Main navigation");
    nav.innerHTML =
      '<a class="nav-brand" href="index.html" aria-label="PG Creatives home">' +
      '<span class="nav-brand-mark" aria-hidden="true">PG</span>' +
      '<span class="nav-brand-text">Creatives</span>' +
      "</a>" +
      '<button class="nav-toggle" type="button" aria-controls="site-nav-links" aria-expanded="false" aria-label="Open navigation menu">' +
      "<span></span><span></span><span></span>" +
      "</button>" +
      '<div class="nav-links" id="site-nav-links">' +
      links +
      "</div>";
    document.body.insertBefore(nav, document.body.firstChild);
  }

  var toggle = nav.querySelector(".nav-toggle");
  var linkContainer = nav.querySelector(".nav-links");
  if (!toggle || !linkContainer) return;

  /* Enable the compact hamburger layout only when JS is available.
     Without JS the links remain visible underneath the brand. */
  nav.classList.add("nav-ready");

  function setOpen(open) {
    nav.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu",
    );
  }

  toggle.addEventListener("click", function () {
    setOpen(!nav.classList.contains("nav-open"));
  });

  linkContainer.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setOpen(false);
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 860) {
      setOpen(false);
    }
  });
})();
