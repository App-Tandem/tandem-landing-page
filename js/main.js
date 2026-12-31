// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Close the mobile menu after a tap on a link in it
document.querySelectorAll("#headerNav a").forEach(link => {
  link.addEventListener("click", () => {
    const nav = document.getElementById("headerNav");
    const btn = document.getElementById("hamburger");
    nav.classList.remove("open");
    if (btn) btn.setAttribute("aria-expanded", "false");
  });
});

// Hamburger menu toggle
const hamburger = document.getElementById("hamburger");
const headerNav = document.getElementById("headerNav");

if (hamburger && headerNav) {
  hamburger.addEventListener("click", () => {
    const isOpen = headerNav.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

// Language list: close it after a click elsewhere or with Escape
const langPick = document.querySelector(".langPick");
if (langPick) {
  document.addEventListener("click", event => {
    if (!langPick.contains(event.target)) langPick.open = false;
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !langPick.open) return;
    langPick.open = false;
    langPick.querySelector("summary").focus();
  });
}

// Keep mobile acquisition focused on the visitor's current platform.
const userAgent = navigator.userAgent || "";
const isIPadOS = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
const visitorPlatform = /android/i.test(userAgent)
  ? "android"
  : (/iphone|ipad|ipod/i.test(userAgent) || isIPadOS)
    ? "ios"
    : "other";

if (visitorPlatform !== "other") {
  document.querySelectorAll(".downloadButtons [data-platform], .cta [data-platform], .midBtns [data-platform]").forEach(link => {
    if (link.dataset.platform !== visitorPlatform) link.classList.add("isDeviceHidden");
    else link.classList.remove("btnSecondary", "secondary"); // the only button left is the main one
  });
  // Short links in the text: on a phone they open its store, on a computer they go to the end of the page.
  const ownStore = document.querySelector(`#get [data-platform="${visitorPlatform}"]`);
  if (ownStore) document.querySelectorAll("a[data-store-link]").forEach(link => { link.href = ownStore.href; });
}

const mobileDownloadBar = document.getElementById("mobileDownloadBar");
const mobileDownloadLink = document.getElementById("mobileDownloadLink");
const finalDownloadSection = document.getElementById("download") || document.querySelector(".article .cta");

if (mobileDownloadBar && mobileDownloadLink) {
  const storeDetails = visitorPlatform === "android"
    ? {
        href: "https://play.google.com/store/apps/details?id=com.thebrunix.tandem",
        label: mobileDownloadLink.dataset.labelAndroid || "Get for Android"
      }
    : visitorPlatform === "ios"
      ? {
          href: mobileDownloadLink.dataset.iosUrl || "https://apps.apple.com/us/app/tandem-for-couples/id6758865751",
          label: mobileDownloadLink.dataset.labelIos || "Get for iPhone"
        }
      : { href: mobileDownloadLink.getAttribute("href") || "#download", label: mobileDownloadLink.dataset.labelOther || "Get Tandem" };

  mobileDownloadLink.href = storeDetails.href;
  mobileDownloadLink.textContent = storeDetails.label;
  document.body.classList.add("hasStickyDownload");

  const updateDownloadBar = () => {
    const finalCtaIsVisible = finalDownloadSection && finalDownloadSection.getBoundingClientRect().top < window.innerHeight * 0.85;
    // Stay away while the working phone is on screen, the bar would cover its tabs.
    const demo = document.getElementById("demo");
    const demoBox = demo && demo.getBoundingClientRect();
    const demoIsVisible = demoBox && demoBox.top < window.innerHeight * 0.6 && demoBox.bottom > window.innerHeight * 0.4;
    mobileDownloadBar.classList.toggle("isVisible", window.scrollY > 300 && !finalCtaIsVisible && !demoIsVisible);
  };

  window.addEventListener("scroll", updateDownloadBar, { passive: true });
  updateDownloadBar();
}

// Article contents: mark the part that is on screen
const tocLinks = [...document.querySelectorAll(".toc a")];
if (tocLinks.length) {
  const byId = new Map(tocLinks.map(link => [link.getAttribute("href").slice(1), link]));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      tocLinks.forEach(link => link.classList.remove("isActive"));
      byId.get(entry.target.id).classList.add("isActive");
    });
  }, { rootMargin: "-90px 0px -70% 0px" });
  byId.forEach((_link, id) => {
    const heading = document.getElementById(id);
    if (heading) spy.observe(heading);
  });
}
