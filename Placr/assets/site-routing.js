/* UI language is independent of the user's App Store country. */
(function (root) {
  "use strict";
  var SUPPORTED = ["zh-Hans", "zh-Hant", "zh-HK", "ja", "en", "de", "es", "fr", "it", "pt-BR", "ko"];
  function matchLanguage(raw) {
    var parts = String(raw || "").trim().replace(/_/g, "-").toLowerCase().split("-");
    var language = parts[0];
    if (language === "zh") {
      if (parts.indexOf("hans") !== -1) return "zh-Hans";
      if (parts.indexOf("hk") !== -1 || parts.indexOf("mo") !== -1) return "zh-HK";
      if (parts.indexOf("hant") !== -1 || parts.indexOf("tw") !== -1) return "zh-Hant";
      return "zh-Hans";
    }
    if (language === "pt") return "pt-BR";
    return SUPPORTED.indexOf(language) !== -1 ? language : null;
  }
  function normalize(raw) {
    return matchLanguage(raw) || "en";
  }
  function readLanguage() {
    var query = new URLSearchParams(location.search).get("lang");
    if (query) return normalize(query);
    // Support links shared before language URLs were standardized.
    var hash = location.hash.slice(1);
    if (hash && normalize(hash) && !document.getElementById(hash)) {
      if (/^[a-z]{2}(-[a-z0-9]+)?$/i.test(hash)) return normalize(hash);
    }
    try {
      var saved = localStorage.getItem("placr.lang");
      if (saved) return normalize(saved);
    } catch (_) {}
    return normalize(navigator.language);
  }
  function rememberLanguage(language, updateURL) {
    try { localStorage.setItem("placr.lang", language); } catch (_) {}
    if (updateURL) {
      var url = new URL(location.href);
      url.searchParams.set("lang", language);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
  }
  function storeURL(country) {
    var region = /^(cn|hk|tw|us|gb|au|ca|jp|kr|fr|de|es|it|br)$/.test(country || "") ? country + "/" : "";
    return "https://apps.apple.com/" + region + "app/id6799345303";
  }
  root.PlacrRouting = { matchLanguage: matchLanguage, normalize: normalize, readLanguage: readLanguage, rememberLanguage: rememberLanguage, storeURL: storeURL };
})(typeof window !== "undefined" ? window : globalThis);
