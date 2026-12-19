/* ChatGPT Ads measurement — opt-in only; no campaign or billing settings here. */
(function () {
  "use strict";
  if (!["inteligente11.com", "www.inteligente11.com"].includes(window.location.hostname)) return;
  const pixelId = "Vo9f9ZfodDkkSoqoCoc6sU";
  const storageKey = "inteligente11-ads-consent-v1";
  const sdkUrl = "https://bzrcdn.openai.com/sdk/oaiq.min.js";
  let consent = null;
  try {
    const value = window.localStorage.getItem(storageKey);
    if (value === "granted" || value === "denied") consent = value;
  } catch { /* Storage unavailable: use the choice for the current page. */ }

  let initialized = false;
  let pageMeasured = false;
  let panel = null;

  function measurePage() {
    if (pageMeasured || window.location.pathname.replace(/\/+$/, "") !== "") return;
    window.oaiq("measure", "page_viewed", { type: "contents", contents: [{ id: "home", name: "Inicio", content_type: "page" }] }, { opt_out: true });
    pageMeasured = true;
  }

  function enableMeasurement() {
    if (consent !== "granted") return;
    if (!initialized) {
      if (!window.oaiq) {
        const queue = function () { queue.q.push(arguments); };
        queue.q = [];
        window.oaiq = queue;
        const script = document.createElement("script");
        script.async = true;
        script.src = sdkUrl;
        document.head.appendChild(script);
      }
      window.oaiq("consent", false);
      window.oaiq("init", { pixelId: pixelId });
      initialized = true;
    }
    window.oaiq("consent", true);
    measurePage();
  }

  function setConsent(value) {
    consent = value;
    try { window.localStorage.setItem(storageKey, value); } catch { /* Keep in-memory preference. */ }
    if (value === "granted") {
      enableMeasurement();
    } else if (initialized && typeof window.oaiq === "function") {
      window.oaiq("consent", false);
      for (const cookie of ["__oppref", "__obref"]) {
        document.cookie = cookie + "=; Max-Age=0; Path=/; Secure; SameSite=Lax";
      }
    }
    if (panel) panel.hidden = true;
  }

  function showPreferences() {
    if (!panel) {
      panel = document.createElement("section");
      panel.className = "i11-ads-preferences";
      panel.setAttribute("aria-label", "Preferencias de medición publicitaria");
      panel.innerHTML = '<div><strong>Preferencias de privacidad</strong><p>Con tu permiso, usamos el píxel de OpenAI para medir visitas y clics de contacto y evaluar nuestros anuncios en ChatGPT. Podés aceptar o rechazar sin afectar el uso del sitio. <a href="/cookies">Ver política de cookies</a>.</p></div><div class="i11-ads-actions"><button type="button" data-ads-choice="denied">Rechazar</button><button type="button" data-ads-choice="granted">Aceptar</button></div>';
      panel.addEventListener("click", function (event) {
        const button = event.target instanceof Element ? event.target.closest("button[data-ads-choice]") : null;
        if (button) setConsent(button.dataset.adsChoice);
      });
      document.body.appendChild(panel);
    }
    panel.hidden = false;
  }

  document.addEventListener("click", function (event) {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    if (target.closest("[data-openai-ads-settings]")) {
      showPreferences();
      panel.querySelector("button")?.focus();
      return;
    }
    if (consent !== "granted" || !initialized || typeof window.oaiq !== "function") return;
    const link = target.closest("a[href]");
    if (!link) return;
    try {
      const url = new URL(link.href, window.location.href);
      if (url.protocol === "https:" && ["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(url.hostname)) {
        // A click shows an intention to contact, not a confirmed message or lead.
        window.oaiq("measure", "custom", { type: "custom" }, { custom_event_name: "whatsapp_click", opt_out: true });
      }
    } catch { /* Invalid URL: leave ordinary navigation untouched. */ }
  }, true);

  if (consent === "granted") enableMeasurement();
  if (consent === null) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", showPreferences, { once: true });
    else showPreferences();
  }
})();
