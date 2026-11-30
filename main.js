(function () {
  "use strict";

  var data = window.SITE_DATA;
  if (!data) return;

  var state = {
    lang: "en",
    filter: "all",
    openBibtexId: null,
    showContacts: true
  };

  // Restore persisted language choice or detect URL query (?lang=zh)
  try {
    var params = new URLSearchParams(window.location.search);
    var urlLang = params.get("lang");
    var savedLang = window.localStorage.getItem("farmertao_lang");
    if (urlLang === "zh" || urlLang === "en") {
      state.lang = urlLang;
    } else if (savedLang === "zh" || savedLang === "en") {
      state.lang = savedLang;
    }
  } catch (err) {
    // Ignore storage access errors in restricted contexts
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderAuthors(authors) {
    return authors
      .map(function (name) {
        if (name === "Yuyang Tao") {
          return "<strong>" + escapeHtml(name) + "</strong>";
        }
        return escapeHtml(name);
      })
      .join(", ");
  }

  function getFilteredPublications() {
    return data.publications.filter(function (pub) {
      if (state.filter === "all") return true;
      if (state.filter === "first") return Boolean(pub.firstAuthor);
      return pub.topic === state.filter;
    });
  }

  function setText(selector, text) {
    var el = document.querySelector(selector);
    if (el) el.textContent = text;
  }

  function renderPublicationItems(pubs, t) {
    return pubs
      .map(function (pub) {
        var isOpen = state.openBibtexId === pub.id;
        var links = [];
        if (pub.links.paper) {
          links.push(
            '<a class="pub-link" href="' +
              escapeHtml(pub.links.paper) +
              '" target="_blank" rel="noopener noreferrer">' +
              escapeHtml(t.actions.paper) +
              "</a>"
          );
        }
        if (pub.links.arxiv) {
          links.push(
            '<a class="pub-link" href="' +
              escapeHtml(pub.links.arxiv) +
              '" target="_blank" rel="noopener noreferrer">' +
              escapeHtml(t.actions.arxiv) +
              "</a>"
          );
        }
        if (pub.links.code) {
          links.push(
            '<a class="pub-link" href="' +
              escapeHtml(pub.links.code) +
              '" target="_blank" rel="noopener noreferrer">' +
              escapeHtml(t.actions.code) +
              "</a>"
          );
        }

        var drawerId = "bib-" + pub.id;
        links.push(
          '<button type="button" class="bibtex-toggle" data-bib-toggle="' +
            escapeHtml(pub.id) +
            '" aria-expanded="' +
            (isOpen ? "true" : "false") +
            '" aria-controls="' +
            escapeHtml(drawerId) +
            '">' +
            escapeHtml(t.actions.bibtex) +
            "</button>"
        );

        return (
          '<li class="pub-item">' +
          '<div class="pub-year">' +
          escapeHtml(pub.year) +
          "</div>" +
          '<div class="pub-content">' +
          '<h3 class="pub-title">' +
          escapeHtml(pub.title) +
          "</h3>" +
          '<p class="pub-authors">' +
          renderAuthors(pub.authors) +
          "</p>" +
          '<div class="pub-meta">' +
          '<span class="pub-venue">' +
          escapeHtml(pub.venue) +
          "</span>" +
          (pub.firstAuthor
            ? '<span class="pub-role">' + escapeHtml(t.firstAuthorLabel) + "</span>"
            : pub.roleNote && pub.roleNote[state.lang]
            ? '<span class="pub-role">' + escapeHtml(pub.roleNote[state.lang]) + "</span>"
            : "") +
          "</div>" +
          '<div class="pub-actions">' +
          links.join("") +
          "</div>" +
          '<div class="bibtex-drawer" id="' +
          escapeHtml(drawerId) +
          '"' +
          (isOpen ? "" : " hidden") +
          ">" +
          '<div class="bibtex-bar">' +
          '<button type="button" class="copy-btn" data-copy-bib="' +
          escapeHtml(pub.id) +
          '">' +
          escapeHtml(t.actions.copy) +
          "</button>" +
          "</div>" +
          '<pre class="bibtex-code">' +
          escapeHtml(pub.bibtex) +
          "</pre>" +
          "</div>" +
          "</div>" +
          "</li>"
        );
      })
      .join("");
  }

  function renderHeroAndStaticCopy() {
    var t = data.copy[state.lang];
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = t.pageTitle;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.metaDescription);

    setText(".skip-link", t.skipToContent);
    setText(".brand-link", t.brand);
    setText('[data-nav="research"]', t.nav.research);
    setText('[data-nav="publications"]', t.nav.publications);
    setText('[data-nav="software"]', t.nav.software);

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = t.nav.langSwitch;
      langBtn.setAttribute("aria-label", t.nav.langSwitchAria);
    }

    var nameEl = document.getElementById("hero-name");
    if (nameEl) {
      if (t.hero.latinName) {
        nameEl.innerHTML =
          escapeHtml(t.hero.name) +
          ' <span class="hero-latin-sub">' +
          escapeHtml(t.hero.latinName) +
          "</span>";
      } else {
        nameEl.textContent = t.hero.name;
      }
    }

    setText("#hero-affiliation", t.hero.affiliation);

    var bioEl = document.getElementById("hero-bio");
    if (bioEl) {
      bioEl.innerHTML = t.hero.paragraphs
        .map(function (p) {
          return "<p>" + escapeHtml(p) + "</p>";
        })
        .join("");
    }

    var linksEl = document.getElementById("hero-links");
    if (linksEl) {
      var linksHtml = [];
      linksHtml.push(
        '<a class="hero-link" href="' +
          escapeHtml(data.profile.scholarUrl) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(t.hero.links.scholar) +
          "</a>"
      );
      linksHtml.push(
        '<a class="hero-link" href="' +
          escapeHtml(data.profile.githubUrl) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(t.hero.links.github) +
          "</a>"
      );
      if (data.profile.email) {
        linksHtml.push(
          '<a class="hero-link" href="mailto:' +
            escapeHtml(data.profile.email) +
            '">' +
            escapeHtml(t.hero.links.email) +
            "</a>"
        );
      }
      if (data.profile.cvUrl) {
        linksHtml.push(
          '<a class="hero-link" href="' +
            escapeHtml(data.profile.cvUrl) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(t.hero.links.cv) +
            "</a>"
        );
      }
      linksEl.innerHTML = linksHtml.join("");
    }

    setText("#plate-caption", t.hero.plate.caption);
    var contactsBtn = document.getElementById("toggle-contacts-btn");
    if (contactsBtn) {
      contactsBtn.textContent = t.hero.plate.toggleContacts;
      contactsBtn.setAttribute("aria-pressed", state.showContacts ? "true" : "false");
    }
    setText("#redesign-btn", t.hero.plate.redesign);

    // Research section
    setText("#research-heading", t.research.heading);
    setText("#research-lead", t.research.lead);
    var threadList = document.getElementById("thread-list");
    if (threadList) {
      threadList.innerHTML = t.research.threads
        .map(function (item) {
          return (
            '<div class="thread-item">' +
            '<h3 class="thread-title">' +
            escapeHtml(item.title) +
            "</h3>" +
            '<p class="thread-copy">' +
            escapeHtml(item.body) +
            "</p>" +
            "</div>"
          );
        })
        .join("");
    }

    // Software section
    setText("#software-heading", t.software.heading);
    setText("#software-lead", t.software.lead);
    var swGrid = document.getElementById("software-grid");
    if (swGrid) {
      swGrid.innerHTML = data.software
        .map(function (sw) {
          return (
            '<article class="software-item">' +
            '<div class="software-header">' +
            '<h3 class="software-name"><a href="' +
            escapeHtml(sw.url) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(sw.name) +
            "</a></h3>" +
            '<span class="software-stack">' +
            escapeHtml(sw.stack) +
            "</span>" +
            "</div>" +
            '<p class="software-desc">' +
            escapeHtml(sw.description[state.lang]) +
            "</p>" +
            '<a class="software-link" href="' +
            escapeHtml(sw.url) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(t.software.repoLink) +
            "</a>" +
            "</article>"
          );
        })
        .join("");
    }

    // Footer
    setText("#footer-name", t.brand);
    setText("#footer-affiliation", t.footer.affiliation);
    setText("#footer-updated", t.footer.updated);
    setText("#footer-github", t.hero.links.github);
    setText("#footer-scholar", t.hero.links.scholar);
  }

  function renderPublications() {
    var t = data.copy[state.lang].publications;
    setText("#publications-heading", t.heading);

    var filterEl = document.getElementById("pub-filters");
    if (filterEl) {
      filterEl.innerHTML = t.filters
        .map(function (f) {
          var active = state.filter === f.id;
          return (
            '<button type="button" class="filter-btn" data-filter="' +
            escapeHtml(f.id) +
            '" aria-pressed="' +
            (active ? "true" : "false") +
            '">' +
            escapeHtml(f.label) +
            "</button>"
          );
        })
        .join("");
    }

    var containerEl = document.getElementById("pub-container");
    if (!containerEl) return;

    var pubs = getFilteredPublications();
    if (!pubs.length) {
      containerEl.innerHTML = '<p class="pub-empty">' + escapeHtml(t.empty) + "</p>";
      return;
    }

    if (state.filter === "all") {
      var bioPubs = pubs.filter(function (p) {
        return p.topic === "bio";
      });
      var tdaPubs = pubs.filter(function (p) {
        return p.topic === "tda";
      });

      var groupsHtml = [];
      if (bioPubs.length) {
        groupsHtml.push(
          '<div class="pub-group">' +
            '<h3 class="pub-group-heading">' +
            escapeHtml(t.groups.bio) +
            "</h3>" +
            '<ul class="pub-list">' +
            renderPublicationItems(bioPubs, t) +
            "</ul>" +
            "</div>"
        );
      }
      if (tdaPubs.length) {
        groupsHtml.push(
          '<div class="pub-group pub-group-earlier">' +
            '<h3 class="pub-group-heading pub-group-heading-earlier">' +
            escapeHtml(t.groups.tda) +
            "</h3>" +
            '<ul class="pub-list">' +
            renderPublicationItems(tdaPubs, t) +
            "</ul>" +
            "</div>"
        );
      }
      containerEl.innerHTML = groupsHtml.join("");
      return;
    }

    containerEl.innerHTML =
      '<ul class="pub-list">' + renderPublicationItems(pubs, t) + "</ul>";
  }

  function renderAll() {
    renderHeroAndStaticCopy();
    renderPublications();
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderAll();

    var canvas = document.getElementById("biomolecule-canvas");
    var plateCtrl = window.initBiomoleculePlate
      ? window.initBiomoleculePlate(canvas, { showContacts: state.showContacts })
      : null;

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        state.lang = state.lang === "en" ? "zh" : "en";
        try {
          window.localStorage.setItem("farmertao_lang", state.lang);
        } catch (err) {
          // Ignore storage error
        }
        renderAll();
      });
    }

    var contactsBtn = document.getElementById("toggle-contacts-btn");
    if (contactsBtn) {
      contactsBtn.addEventListener("click", function () {
        state.showContacts = !state.showContacts;
        contactsBtn.setAttribute("aria-pressed", state.showContacts ? "true" : "false");
        if (plateCtrl) plateCtrl.setShowContacts(state.showContacts);
      });
    }

    var redesignBtn = document.getElementById("redesign-btn");
    if (redesignBtn) {
      redesignBtn.addEventListener("click", function () {
        if (plateCtrl) plateCtrl.redesign();
      });
    }

    var pubFilters = document.getElementById("pub-filters");
    if (pubFilters) {
      pubFilters.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-filter]");
        if (!btn) return;
        state.filter = btn.getAttribute("data-filter") || "all";
        renderPublications();
      });
    }

    var pubContainer = document.getElementById("pub-container");
    if (pubContainer) {
      pubContainer.addEventListener("click", function (event) {
        var toggleBtn = event.target.closest("[data-bib-toggle]");
        if (toggleBtn) {
          var id = toggleBtn.getAttribute("data-bib-toggle");
          state.openBibtexId = state.openBibtexId === id ? null : id;
          renderPublications();
          return;
        }

        var copyBtn = event.target.closest("[data-copy-bib]");
        if (copyBtn) {
          var bibId = copyBtn.getAttribute("data-copy-bib");
          var pub = data.publications.find(function (p) {
            return p.id === bibId;
          });
          if (!pub) return;

          var t = data.copy[state.lang].publications.actions;
          var confirmCopy = function () {
            copyBtn.textContent = t.copied;
            copyBtn.setAttribute("data-copied", "true");
            window.setTimeout(function () {
              copyBtn.textContent = t.copy;
              copyBtn.removeAttribute("data-copied");
            }, 1800);
          };

          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(pub.bibtex).then(confirmCopy).catch(function () {});
          } else {
            var ta = document.createElement("textarea");
            ta.value = pub.bibtex;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            try {
              document.execCommand("copy");
              confirmCopy();
            } finally {
              document.body.removeChild(ta);
            }
          }
        }
      });
    }
  });
})();
