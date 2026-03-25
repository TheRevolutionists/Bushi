function setActiveNav() {
  const links = document.querySelectorAll("[data-nav='top'] a[data-page]");
  const current = (window.location.pathname || "/").toLowerCase();

  for (const a of links) {
    const page = (a.getAttribute("data-page") || "").toLowerCase();
    const isHome = current.endsWith("/") || current.endsWith("/index.html") || current.endsWith("index.html");
    const isSupportSubPage = current.endsWith("/content.html") || current.endsWith("/blog.html");

    const isPage =
      page === "home"
        ? isHome
        : page === "support"
          ? current.endsWith("/support.html") || current.endsWith("/support") || isSupportSubPage
          : current.endsWith(`/${page}.html`) || current.endsWith(`/${page}`);

    const active = isPage;
    if (active) a.classList.add("active");
    else a.classList.remove("active");
  }
}

function initMobileNav() {
  const toggle = document.querySelector("[data-mobile-toggle]");
  const nav = document.querySelector("[data-nav='top']");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  // Close on link click (mobile).
  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => nav.classList.remove("open"));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setActiveNav();
  initMobileNav();
});

