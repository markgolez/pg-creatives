/* ============================================================
   PG Creatives - shared navigation
   Injects the same top navigation on every page and marks the
   current page as active. Add <script src="nav.js"></script>
   just before </body> on any new page.
   ============================================================ */
(function () {
  "use strict";

  var pages = [
    { label: "Home", href: "home.html", files: ["home.html", "index.html", ""] },
    { label: "Gallery", href: "gallery.html", files: ["gallery.html"] },
    { label: "About Us", href: "aboutUs.html", files: ["aboutus.html"] },
    { label: "Pricing", href: "pricing.html", files: ["pricing.html"] },
    { label: "Promotions", href: "promotions.html", files: ["promotions.html"] },
  ];

  var currentFile;
  try {
    currentFile = decodeURIComponent(window.location.pathname.split("/").pop()).toLowerCase();
  } catch (error) {
    currentFile = window.location.pathname.split("/").pop().toLowerCase();
  }

  function isCurrent(page) {
    return page.files.indexOf(currentFile) !== -1;
  }

  var links = pages
    .map(function (page) {
      var active = isCurrent(page);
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

  var nav = document.createElement("nav");
  nav.id = "site-nav";
  nav.setAttribute("aria-label", "Main navigation");
  nav.innerHTML =
    '<a class="nav-brand" href="home.html" aria-label="PG Creatives home">' +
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

  var toggle = nav.querySelector(".nav-toggle");
  var linkContainer = nav.querySelector(".nav-links");

  function closeMenu() {
    nav.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
  }

  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  });

  linkContainer.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      closeMenu();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 860) {
      closeMenu();
    }
  });

  /* Only the about page needs a normal document flow below the bar.
     Home, gallery, pricing and promotions use full-bleed headers. */
  if (currentFile === "aboutus.html") {
    document.body.classList.add("nav-offset");
  }
})();
