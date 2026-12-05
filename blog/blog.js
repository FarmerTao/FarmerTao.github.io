(function () {
  "use strict";

  var data = window.SITE_DATA || { copy: {} };
  var params = new URLSearchParams(window.location.search);

  var lang = "en";
  try {
    var urlLang = params.get("lang");
    var savedLang = window.localStorage.getItem("farmertao_lang");
    if (urlLang === "zh" || urlLang === "en") lang = urlLang;
    else if (savedLang === "zh" || savedLang === "en") lang = savedLang;
  } catch (err) {
    // Ignore storage errors
  }

  var SLUG_RE = /^[a-z0-9][a-z0-9-]*$/;
  var WIDGET_RE = /^[a-z0-9][a-z0-9-]*$/;
  var rawSlug = params.get("p");
  var slug = rawSlug && SLUG_RE.test(rawSlug) ? rawSlug : null;
  var invalidSlug = Boolean(rawSlug) && !slug;

  var state = {
    allPosts: null,
    posts: null,
    listError: false,
    postMdByLang: {},
    postError: false
  };

  var loadedWidgets = {};
  var activeCleanup = null;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loc(val) {
    if (val && typeof val === "object" && !Array.isArray(val)) {
      return val[lang] || val.en || val.zh || "";
    }
    return val;
  }

  function copy() {
    return (data.copy && (data.copy[lang] || data.copy.en)) || {};
  }

  function blogCopy() {
    return copy().blog || {};
  }

  function setText(selector, text) {
    var el = document.querySelector(selector);
    if (el && text) el.textContent = text;
  }

  function formatDate(iso) {
    var d = new Date(String(iso) + "T00:00:00Z");
    if (isNaN(d.getTime())) return String(iso || "");
    try {
      return new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : "en-US", {
        year: "numeric",
        month: lang === "zh" ? "long" : "short",
        day: "numeric",
        timeZone: "UTC"
      }).format(d);
    } catch (err) {
      return String(iso);
    }
  }

  function readingMinutes(md) {
    var plain = String(md || "").replace(/<div[^>]*data-widget=[^>]*>[\s\S]*?<\/div>/gi, " ");
    var cjk = (plain.match(/[\u3400-\u9fff]/g) || []).length;
    var words = (plain.replace(/[\u3400-\u9fff]/g, " ").match(/[A-Za-z0-9]+/g) || []).length;
    return Math.max(1, Math.round(words / 220 + cjk / 400));
  }

  function tagsHtml(rawTags) {
    var tags = loc(rawTags);
    if (!Array.isArray(tags) || !tags.length) return "";
    return (
      '<ul class="blog-tags">' +
      tags
        .map(function (tag) {
          return '<li class="blog-tag">' + esc(tag) + "</li>";
        })
        .join("") +
      "</ul>"
    );
  }

  function normalizePosts(list) {
    return (Array.isArray(list) ? list : []).filter(function (p) {
      return p && typeof p.slug === "string" && SLUG_RE.test(p.slug) && loc(p.title);
    });
  }

  function publishedPosts(list) {
    return list
      .filter(function (p) {
        return !p.draft;
      })
      .sort(function (a, b) {
        return String(b.date || "").localeCompare(String(a.date || ""));
      });
  }

  function currentMeta() {
    if (!state.allPosts || !slug) return null;
    return (
      state.allPosts.filter(function (p) {
        return p.slug === slug;
      })[0] || null
    );
  }

  function postFileForLang(meta, targetLang) {
    if (targetLang === "zh" && meta && meta.fileZh) return "posts/" + meta.fileZh;
    return "posts/" + slug + ".md";
  }

  function ensurePostLoaded() {
    if (!slug) return;
    var meta = currentMeta();
    var targetKey = meta && meta.fileZh && lang === "zh" ? "zh" : "en";
    if (state.postMdByLang[targetKey] !== undefined) {
      render();
      return;
    }
    var fileUrl = postFileForLang(meta, targetKey);
    fetch(fileUrl, { cache: "no-cache" })
      .then(function (resp) {
        if (!resp.ok) throw new Error("HTTP " + resp.status);
        return resp.text();
      })
      .then(function (text) {
        state.postMdByLang[targetKey] = text;
        state.postError = false;
        render();
      })
      .catch(function () {
        if (targetKey === "zh" && state.postMdByLang.en !== undefined) {
          render();
          return;
        }
        state.postError = true;
        render();
      });
  }

  function mountPostWidget(meta, root) {
    if (typeof activeCleanup === "function") {
      try {
        activeCleanup();
      } catch (err) {
        // Ignore cleanup errors
      }
      activeCleanup = null;
    }
    if (!meta || !meta.widget || !WIDGET_RE.test(meta.widget)) return;
    var prose = root.querySelector(".prose");
    if (!prose) return;
    var widgetName = meta.widget;

    function runMount() {
      var api = window.BLOG_WIDGETS && window.BLOG_WIDGETS[widgetName];
      if (!api || typeof api.mount !== "function") return;
      var currentProse = document.querySelector("#blog-root .prose");
      if (!currentProse) return;
      var cleanup = api.mount(currentProse, lang);
      if (typeof cleanup === "function") activeCleanup = cleanup;
    }

    if (window.BLOG_WIDGETS && window.BLOG_WIDGETS[widgetName]) {
      runMount();
      return;
    }

    if (loadedWidgets[widgetName]) return;
    loadedWidgets[widgetName] = true;

    var script = document.createElement("script");
    script.src = "widgets/" + widgetName + ".js?v=20261205e";
    script.defer = true;
    script.onload = runMount;
    document.head.appendChild(script);
  }

  function renderChrome() {
    var t = copy();
    var b = blogCopy();
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";

    if (t.nav) {
      setText('[data-nav="publications"]', t.nav.publications);
      setText('[data-nav="research"]', t.nav.research);
      setText('[data-nav="blog"]', t.nav.blog);
      setText('[data-nav="software"]', t.nav.software);
      var langBtn = document.getElementById("lang-toggle");
      if (langBtn) {
        langBtn.textContent = t.nav.langSwitch;
        langBtn.setAttribute("aria-label", t.nav.langSwitchAria);
      }
    }
    setText(".skip-link", t.skipToContent);
    setText("#footer-name", t.brand);
    if (t.footer) setText("#footer-affiliation", t.footer.affiliation);
    if (!slug) document.title = (b.heading || "Blog") + " — Yuyang Tao";
  }

  function renderList(root) {
    var b = blogCopy();
    var body;

    if (state.listError) {
      body = '<p class="blog-empty">' + esc(b.loadError || "Could not load posts.") + "</p>";
    } else if (!state.posts) {
      body = "";
    } else if (!state.posts.length) {
      body = '<p class="blog-empty">' + esc(b.empty || "No posts yet.") + "</p>";
    } else {
      body =
        '<ul class="blog-list">' +
        state.posts
          .map(function (p) {
            var title = loc(p.title);
            var summary = loc(p.summary);
            return (
              '<li class="blog-list-item">' +
              '<a href="?p=' + encodeURIComponent(p.slug) + '">' +
              '<time class="blog-date" datetime="' + esc(p.date || "") + '">' + esc(formatDate(p.date)) + "</time>" +
              '<div class="blog-list-body">' +
              '<h2 class="blog-list-title">' + esc(title) + "</h2>" +
              (summary ? '<p class="blog-list-summary">' + esc(summary) + "</p>" : "") +
              tagsHtml(p.tags) +
              "</div>" +
              "</a>" +
              "</li>"
            );
          })
          .join("") +
        "</ul>";
    }

    root.innerHTML =
      '<div class="wrap">' +
      '<div class="section-header">' +
      "<div>" +
      '<h1 class="section-heading">' + esc(b.heading || "Blog") + "</h1>" +
      '<p class="section-lead">' + esc(b.lead || "") + "</p>" +
      "</div>" +
      "</div>" +
      body +
      "</div>";
  }

  function renderPost(root) {
    var b = blogCopy();
    var back =
      '<a class="post-back" href="./"><span aria-hidden="true">←</span> ' +
      esc(b.allPosts || "All posts") +
      "</a>";

    var meta = currentMeta();
    var activeKey = meta && meta.fileZh && lang === "zh" ? "zh" : "en";
    var md =
      state.postMdByLang[activeKey] !== undefined
        ? state.postMdByLang[activeKey]
        : state.postMdByLang.en;

    var notFound =
      invalidSlug ||
      state.postError ||
      (state.allPosts && !meta) ||
      state.listError;

    var inner;
    if (notFound) {
      document.title = (b.heading || "Blog") + " — Yuyang Tao";
      inner = back + '<p class="blog-empty">' + esc(b.notFound || "This post could not be found.") + "</p>";
    } else if (!meta || md === undefined) {
      inner = back;
    } else {
      var title = loc(meta.title);
      document.title = title + " — Yuyang Tao";
      var html =
        window.marked && typeof window.marked.parse === "function"
          ? window.marked.parse(md)
          : "<pre>" + esc(md) + "</pre>";
      var minutes = readingMinutes(md);
      inner =
        back +
        '<header class="post-header">' +
        '<h1 class="post-title">' + esc(title) + "</h1>" +
        '<div class="post-meta">' +
        '<time datetime="' + esc(meta.date || "") + '">' + esc(formatDate(meta.date)) + "</time>" +
        '<span aria-hidden="true">·</span>' +
        "<span>" + esc(minutes + " " + (b.minRead || "min read")) + "</span>" +
        tagsHtml(meta.tags) +
        "</div>" +
        "</header>" +
        '<div class="prose">' + html + "</div>";
    }

    root.innerHTML = '<div class="wrap"><article class="post">' + inner + "</article></div>";
    if (meta && md !== undefined && !notFound) {
      mountPostWidget(meta, root);
    }
  }

  function render() {
    renderChrome();
    var root = document.getElementById("blog-root");
    if (!root) return;
    if (slug || invalidSlug) renderPost(root);
    else renderList(root);
  }

  document.addEventListener("DOMContentLoaded", function () {
    render();

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        lang = lang === "en" ? "zh" : "en";
        try {
          window.localStorage.setItem("farmertao_lang", lang);
        } catch (err) {
          // Ignore storage errors
        }
        if (slug) ensurePostLoaded();
        else render();
      });
    }

    fetch("posts.json", { cache: "no-cache" })
      .then(function (resp) {
        if (!resp.ok) throw new Error("HTTP " + resp.status);
        return resp.json();
      })
      .then(function (list) {
        state.allPosts = normalizePosts(list);
        state.posts = publishedPosts(state.allPosts);
        if (slug) ensurePostLoaded();
        else render();
      })
      .catch(function () {
        state.listError = true;
        render();
      });
  });
})();
