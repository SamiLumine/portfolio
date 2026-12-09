/*
 * Rendu des projets, changement de langue et de thème.
 * Les textes viennent de i18n.js (interface) et projects.js (projets).
 */
(function () {
  "use strict";

  var root = document.documentElement;
  var DICT = window.I18N || {};
  var PROJECTS = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
  var LANGS = ["fr", "en"];
  var lang = LANGS.indexOf(root.lang) !== -1 ? root.lang : "fr";

  // Fonctions appelées à chaque changement de langue (textes des projets).
  var localizers = [];

  /* ---------- Utilitaires ---------- */

  function t(key) {
    var table = DICT[lang] || {};
    if (key in table) return table[key];
    return (DICT.fr && DICT.fr[key]) || key;
  }

  // Texte localisé d'un champ { fr, en } (ou d'une simple chaîne).
  function pick(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[lang] || value.fr || value.en || "";
  }

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* stockage indisponible */ }
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function icon(name) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "icon");
    svg.setAttribute("aria-hidden", "true");
    var use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", "#i-" + name);
    svg.appendChild(use);
    return svg;
  }

  // Enregistre une mise à jour de texte et l'applique immédiatement.
  function localize(fn) {
    localizers.push(fn);
    fn();
  }

  // Lien externe ouvert dans un nouvel onglet, annoncé aux lecteurs d'écran.
  function externalLink(href, className, iconName, labelFn, badge) {
    var a = el("a", className);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    if (iconName) a.appendChild(icon(iconName));
    var label = el("span");
    a.appendChild(label);
    var badgeNode = null;
    if (badge) {
      badgeNode = el("span", "badge", badge.toUpperCase());
      badgeNode.setAttribute("aria-hidden", "true");
      a.appendChild(badgeNode);
    }
    var sr = el("span", "sr-only");
    a.appendChild(sr);
    localize(function () {
      label.textContent = labelFn();
      sr.textContent = (badge ? " (" + t("lang." + badge) + ")" : "") + " " + t("a11y.newTab");
    });
    return a;
  }

  /* ---------- Projets ---------- */

  function yearKey(project) {
    var years = String(project.year || "").match(/\d{4}/g);
    return years ? Math.max.apply(null, years.map(Number)) : -Infinity;
  }

  function buildMedia(project) {
    var items = (project.media || []).filter(function (m) { return m && m.src; });
    if (!items.length) return null;

    var wrap = el("div", "project-media" + (items.length > 1 ? " is-multi" : ""));
    var strip = el("div", "media-strip");
    if (items.length > 1) {
      // Défilement horizontal accessible au clavier.
      strip.tabIndex = 0;
      strip.setAttribute("role", "region");
    }

    items.forEach(function (m, i) {
      var frame = el("div", "media-frame");
      var node;
      if (m.type === "video") {
        node = document.createElement("video");
        node.controls = true;
        node.preload = "metadata";
        node.playsInline = true;
        if (m.poster) node.poster = m.poster;
        var source = document.createElement("source");
        // "#t=0.1" affiche la première image de la vidéo au lieu d'un cadre noir.
        source.src = m.poster ? m.src : m.src + "#t=0.1";
        source.type = "video/mp4";
        node.appendChild(source);
        localize(function () { node.setAttribute("aria-label", pick(m.alt)); });
      } else {
        node = document.createElement("img");
        node.src = m.src;
        node.loading = "lazy";
        node.decoding = "async";
        localize(function () { node.alt = pick(m.alt); });
      }
      frame.appendChild(node);
      if (items.length > 1) {
        var count = el("span", "media-count", (i + 1) + " / " + items.length);
        count.setAttribute("aria-hidden", "true");
        frame.appendChild(count);
      }
      strip.appendChild(frame);
    });

    if (items.length > 1) {
      localize(function () { strip.setAttribute("aria-label", t("projects.media") + " : " + pick(project.title)); });
    }
    wrap.appendChild(strip);
    return wrap;
  }

  function buildCard(project, featured) {
    var card = el("article", "project-card reveal" + (featured ? " is-featured" : ""));
    if (project.id) card.id = "project-" + project.id;

    var titleId = "project-title-" + (project.id || Math.random().toString(36).slice(2));
    card.setAttribute("aria-labelledby", titleId);

    var media = buildMedia(project);
    if (media) card.appendChild(media);

    var body = el("div", "project-body");

    // Année et contexte : rendus seulement s'ils existent.
    if (project.year || project.context) {
      var meta = el("p", "project-meta");
      if (project.year) meta.appendChild(el("span", "project-year", String(project.year)));
      if (project.context) {
        var ctx = el("span", "project-context");
        meta.appendChild(ctx);
        localize(function () { ctx.textContent = pick(project.context); });
      }
      body.appendChild(meta);
    }

    var h3 = el("h3", "project-title");
    h3.id = titleId;
    body.appendChild(h3);
    localize(function () { h3.textContent = pick(project.title); });

    if (project.description) {
      var desc = el("p", "project-desc");
      body.appendChild(desc);
      localize(function () { desc.textContent = pick(project.description); });
    }

    if (project.tech && project.tech.length) {
      var tags = el("ul", "tags");
      tags.setAttribute("role", "list");
      project.tech.forEach(function (name) { tags.appendChild(el("li", "tag", name)); });
      localize(function () { tags.setAttribute("aria-label", t("projects.tech")); });
      body.appendChild(tags);
    }

    var links = el("div", "project-links");
    if (project.github) {
      var hasPage = (project.links || []).some(function (l) { return l && l.href && !/^[a-z]+:/i.test(l.href); });
      links.appendChild(externalLink(project.github, hasPage ? "plink" : "plink plink-primary", "github", function () { return t("projects.code"); }));
    }
    (project.reports || []).forEach(function (r) {
      if (!r || !r.href) return;
      links.appendChild(externalLink(r.href, "plink", "doc", function () {
        return r.label ? pick(r.label) : t("projects.report");
      }, r.lang));
    });
    (project.links || []).forEach(function (l) {
      if (!l || !l.href) return;
      if (!/^[a-z]+:/i.test(l.href)) { // a page of this site: same tab, first and primary action
        var a = el("a", "plink plink-primary");
        a.href = l.href;
        a.appendChild(icon("arrow"));
        var span = el("span");
        a.appendChild(span);
        localize(function () { span.textContent = pick(l.label); });
        links.insertBefore(a, links.firstChild);
        return;
      }
      links.appendChild(externalLink(l.href, "plink", "link", function () { return pick(l.label) || l.href; }));
    });
    if (links.childNodes.length) body.appendChild(links);

    card.appendChild(body);
    return card;
  }

  function renderProjects() {
    var featuredBox = document.getElementById("featured-projects");
    var grid = document.getElementById("project-grid");
    if (!featuredBox || !grid) return;

    var list = PROJECTS
      .filter(function (p) { return p && p.title; })
      .map(function (p, i) { return { p: p, i: i }; })
      .sort(function (a, b) { return (yearKey(b.p) - yearKey(a.p)) || (a.i - b.i); })
      .map(function (x) { return x.p; });

    list.forEach(function (p) {
      if (p.featured) {
        featuredBox.appendChild(buildCard(p, true));
      } else {
        var li = el("li");
        li.appendChild(buildCard(p, false));
        grid.appendChild(li);
      }
    });

    if (!featuredBox.childNodes.length) featuredBox.hidden = true;
    if (!grid.childNodes.length) grid.hidden = true;
  }

  /* ---------- Langue ---------- */

  function applyLanguage() {
    root.lang = lang;
    var page = root.getAttribute("data-page") || "meta"; // "play" on jouer/: its own title and description
    document.title = t(page + ".title");
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t(page + ".description"));

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      node.textContent = t(node.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (node) {
      node.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length === 2) node.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    });

    localizers.forEach(function (fn) { fn(); });
    updateThemeLabel();
    root.classList.remove("i18n-pending");
  }

  function setLanguage(next) {
    if (LANGS.indexOf(next) === -1 || next === lang) return;
    lang = next;
    store("lang", lang);
    applyLanguage();
  }

  /* ---------- Thème ---------- */

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function updateThemeLabel() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.setAttribute("aria-label", t(currentTheme() === "dark" ? "a11y.themeToLight" : "a11y.themeToDark"));
  }

  function setTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist) store("theme", theme);
    updateThemeLabel();
  }

  function hasStoredTheme() {
    try { var v = localStorage.getItem("theme"); return v === "light" || v === "dark"; } catch (e) { return false; }
  }

  /* ---------- Apparition au défilement ---------- */

  function setupReveal() {
    var nodes = document.querySelectorAll(".reveal");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -5% 0px", threshold: 0 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ---------- Initialisation ---------- */

  function init() {
    try {
      renderProjects();
      applyLanguage();

      document.querySelectorAll("[data-lang]").forEach(function (btn) {
        btn.addEventListener("click", function () { setLanguage(btn.getAttribute("data-lang")); });
      });

      var toggle = document.getElementById("theme-toggle");
      if (toggle) {
        toggle.addEventListener("click", function () {
          setTheme(currentTheme() === "dark" ? "light" : "dark", true);
        });
      }

      // Suit la préférence système tant que l'utilisateur n'a rien choisi.
      if (window.matchMedia) {
        var mq = window.matchMedia("(prefers-color-scheme: dark)");
        var onChange = function (e) { if (!hasStoredTheme()) setTheme(e.matches ? "dark" : "light", false); };
        if (mq.addEventListener) mq.addEventListener("change", onChange);
        else if (mq.addListener) mq.addListener(onChange);
      }

      var year = document.getElementById("year");
      if (year) year.textContent = String(new Date().getFullYear());

      setupReveal();
    } finally {
      root.classList.remove("i18n-pending");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
