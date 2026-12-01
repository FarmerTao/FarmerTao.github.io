(function () {
  "use strict";

  var data = window.SITE_DATA;
  if (!data) return;

  var prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var state = {
    lang: "en",
    filter: "all",
    openBibtexId: null,
    slideIndex: 0,
    manualPaused: Boolean(prefersReduced),
    hoverPaused: false,
    focusPaused: false,
    lightboxOpen: false
  };

  var autoTimer = null;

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

  function setText(selector, text) {
    var el = document.querySelector(selector);
    if (el) el.textContent = text;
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
      return pub.topic === state.filter;
    });
  }

  function getSlides() {
    return data.publications.map(function (pub) {
      return {
        id: pub.id,
        shortTitle:
          (pub.shortTitle && pub.shortTitle[state.lang]) || pub.title,
        fullTitle: pub.title,
        src: (pub.figure && (pub.figure.heroSrc || pub.figure.src)) || "",
        lightboxSrc: (pub.figure && pub.figure.src) || "",
        alt: (pub.figure && pub.figure.alt) || pub.title,
        theme: (pub.figure && pub.figure.theme) || "light"
      };
    });
  }

  function updateCarouselView() {
    var slides = getSlides();
    if (!slides.length) return;
    if (state.slideIndex < 0) state.slideIndex = slides.length - 1;
    if (state.slideIndex >= slides.length) state.slideIndex = 0;

    var track = document.getElementById("carousel-track");
    if (track) {
      track.style.transform = "translateX(-" + state.slideIndex * 100 + "%)";
    }

    var current = slides[state.slideIndex];
    setText("#carousel-label", current.shortTitle);
    setText("#carousel-count", state.slideIndex + 1 + " / " + slides.length);

    var dotsEl = document.getElementById("carousel-dots");
    if (dotsEl) {
      var dots = dotsEl.querySelectorAll(".showcase-dot");
      dots.forEach(function (dot, idx) {
        dot.setAttribute(
          "aria-current",
          idx === state.slideIndex ? "true" : "false"
        );
      });
    }

    var toggleBtn = document.getElementById("carousel-toggle");
    var cCopy = data.copy[state.lang].hero.carousel;
    if (toggleBtn && cCopy) {
      toggleBtn.setAttribute(
        "aria-pressed",
        state.manualPaused ? "true" : "false"
      );
      toggleBtn.setAttribute(
        "aria-label",
        state.manualPaused ? cCopy.play : cCopy.pause
      );
    }
  }

  function renderCarousel() {
    var slides = getSlides();
    var cCopy = data.copy[state.lang].hero.carousel;
    var region = document.getElementById("hero-carousel");
    if (region && cCopy) {
      region.setAttribute("aria-label", cCopy.regionLabel);
    }

    var prevBtn = document.getElementById("carousel-prev");
    var nextBtn = document.getElementById("carousel-next");
    if (prevBtn && cCopy) prevBtn.setAttribute("aria-label", cCopy.prev);
    if (nextBtn && cCopy) nextBtn.setAttribute("aria-label", cCopy.next);

    var track = document.getElementById("carousel-track");
    if (track) {
      track.innerHTML = slides
        .map(function (slide) {
          return (
            '<div class="showcase-slide">' +
            '<button type="button" class="showcase-slide-btn" data-lightbox-src="' +
            escapeHtml(slide.lightboxSrc) +
            '" data-lightbox-alt="' +
            escapeHtml(slide.alt) +
            '" data-lightbox-title="' +
            escapeHtml(slide.fullTitle) +
            '" data-lightbox-theme="' +
            escapeHtml(slide.theme) +
            '" aria-label="' +
            escapeHtml(
              data.copy[state.lang].publications.actions.inspectFigure +
                ": " +
                slide.fullTitle
            ) +
            '">' +
            '<img class="showcase-img" src="' +
            escapeHtml(slide.src) +
            '" alt="' +
            escapeHtml(slide.alt) +
            '">' +
            "</button>" +
            "</div>"
          );
        })
        .join("");
    }

    var dotsEl = document.getElementById("carousel-dots");
    if (dotsEl) {
      dotsEl.innerHTML = slides
        .map(function (slide, idx) {
          var ariaLabel = cCopy
            ? cCopy.goToSlide + " " + (idx + 1) + ": " + slide.shortTitle
            : "Slide " + (idx + 1);
          return (
            '<button type="button" class="showcase-dot" data-slide-index="' +
            idx +
            '" aria-label="' +
            escapeHtml(ariaLabel) +
            '" aria-current="' +
            (idx === state.slideIndex ? "true" : "false") +
            '"></button>'
          );
        })
        .join("");
    }

    updateCarouselView();
  }

  function syncAutoSlide() {
    if (autoTimer !== null) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
    if (
      state.manualPaused ||
      state.hoverPaused ||
      state.focusPaused ||
      state.lightboxOpen ||
      document.hidden
    ) {
      return;
    }
    autoTimer = window.setInterval(function () {
      var slides = getSlides();
      if (!slides.length) return;
      state.slideIndex = (state.slideIndex + 1) % slides.length;
      updateCarouselView();
    }, 4200);
  }

  function goToSlide(nextIndex) {
    var slides = getSlides();
    if (!slides.length) return;
    state.slideIndex = (nextIndex + slides.length) % slides.length;
    updateCarouselView();
    syncAutoSlide();
  }

  function openLightbox(src, alt, title, theme) {
    var dialog = document.getElementById("figure-lightbox");
    if (!dialog) return;

    var img = document.getElementById("lightbox-img");
    var titleEl = document.getElementById("lightbox-title");
    var stageEl = document.getElementById("lightbox-stage");
    var closeBtn = document.getElementById("lightbox-close");
    var t = data.copy[state.lang].publications.actions;

    if (img) {
      img.src = src;
      img.alt = alt || title || "";
    }
    if (titleEl) titleEl.textContent = title || "";
    if (stageEl) {
      stageEl.classList.toggle("lightbox-stage--dark", theme === "dark");
    }
    if (closeBtn) closeBtn.textContent = t.closeLightbox;

    state.lightboxOpen = true;
    syncAutoSlide();

    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closeLightbox() {
    var dialog = document.getElementById("figure-lightbox");
    if (!dialog) return;
    if (typeof dialog.close === "function") {
      if (dialog.open) dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
    state.lightboxOpen = false;
    syncAutoSlide();
  }

  function renderPublicationCards(pubs, t) {
    return pubs
      .map(function (pub) {
        var isOpen = state.openBibtexId === pub.id;
        var primaryUrl = pub.links.paper || pub.links.arxiv || pub.links.code || "#";
        var links = [];

        if (pub.links.paper) {
          links.push(
            '<a class="action-chip" href="' +
              escapeHtml(pub.links.paper) +
              '" target="_blank" rel="noopener noreferrer">' +
              escapeHtml(t.actions.paper) +
              "</a>"
          );
        }
        if (pub.links.arxiv) {
          links.push(
            '<a class="action-chip" href="' +
              escapeHtml(pub.links.arxiv) +
              '" target="_blank" rel="noopener noreferrer">' +
              escapeHtml(t.actions.arxiv) +
              "</a>"
          );
        }
        if (pub.links.code) {
          links.push(
            '<a class="action-chip" href="' +
              escapeHtml(pub.links.code) +
              '" target="_blank" rel="noopener noreferrer">' +
              escapeHtml(t.actions.code) +
              "</a>"
          );
        }

        var drawerId = "bib-" + pub.id;
        links.push(
          '<button type="button" class="action-chip" data-bib-toggle="' +
            escapeHtml(pub.id) +
            '" aria-expanded="' +
            (isOpen ? "true" : "false") +
            '" aria-controls="' +
            escapeHtml(drawerId) +
            '">' +
            escapeHtml(t.actions.bibtex) +
            "</button>"
        );

        var roleText = pub.firstAuthor
          ? t.firstAuthorLabel
          : pub.roleNote && pub.roleNote[state.lang]
          ? pub.roleNote[state.lang]
          : "";

        var figTheme = pub.figure && pub.figure.theme === "dark" ? "dark" : "light";
        var figBtnClass =
          figTheme === "dark"
            ? "pub-figure-btn pub-figure-btn--dark"
            : "pub-figure-btn";

        return (
          '<li class="pub-card">' +
          '<button type="button" class="' +
          figBtnClass +
          '" data-lightbox-src="' +
          escapeHtml(pub.figure.src) +
          '" data-lightbox-alt="' +
          escapeHtml(pub.figure.alt) +
          '" data-lightbox-title="' +
          escapeHtml(pub.title) +
          '" data-lightbox-theme="' +
          figTheme +
          '" aria-label="' +
          escapeHtml(t.actions.inspectFigure + ": " + pub.title) +
          '">' +
          '<img class="pub-figure-img" src="' +
          escapeHtml(pub.figure.src) +
          '" alt="' +
          escapeHtml(pub.figure.alt) +
          '" loading="lazy">' +
          "</button>" +
          '<div class="pub-content">' +
          '<div class="pub-badges">' +
          '<span class="pub-year-pill">' +
          escapeHtml(pub.year) +
          "</span>" +
          '<span class="pub-venue-pill">' +
          escapeHtml(pub.venue) +
          "</span>" +
          (roleText ? '<span class="pub-role-pill">' + escapeHtml(roleText) + "</span>" : "") +
          "</div>" +
          '<h3 class="pub-title">' +
          '<a class="pub-title-link" href="' +
          escapeHtml(primaryUrl) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(pub.title) +
          "</a>" +
          "</h3>" +
          '<p class="pub-authors">' +
          renderAuthors(pub.authors) +
          "</p>" +
          (pub.summary && pub.summary[state.lang]
            ? '<p class="pub-summary">' + escapeHtml(pub.summary[state.lang]) + "</p>"
            : "") +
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
    setText(".brand-text", t.brand);
    setText('[data-nav="publications"]', t.nav.publications);
    setText('[data-nav="research"]', t.nav.research);
    setText('[data-nav="software"]', t.nav.software);

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = t.nav.langSwitch;
      langBtn.setAttribute("aria-label", t.nav.langSwitchAria);
    }

    setText("#hero-affiliation", t.hero.affiliation);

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

    setText("#hero-statement", t.hero.statement);

    var actionsEl = document.getElementById("hero-actions");
    if (actionsEl) {
      var btns = [];
      btns.push(
        '<a class="btn btn--primary" href="' +
          escapeHtml(data.profile.scholarUrl) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(t.hero.primaryAction) +
          "</a>"
      );
      btns.push(
        '<a class="btn btn--secondary" href="' +
          escapeHtml(data.profile.githubUrl) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(t.hero.secondaryAction) +
          "</a>"
      );
      if (data.profile.email) {
        btns.push(
          '<a class="btn btn--secondary" href="mailto:' +
            escapeHtml(data.profile.email) +
            '">' +
            escapeHtml(t.hero.emailAction) +
            "</a>"
        );
      }
      if (data.profile.cvUrl) {
        btns.push(
          '<a class="btn btn--secondary" href="' +
            escapeHtml(data.profile.cvUrl) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(t.hero.cvAction) +
            "</a>"
        );
      }
      actionsEl.innerHTML = btns.join("");
    }

    var topicsEl = document.getElementById("hero-topics");
    if (topicsEl) {
      topicsEl.innerHTML = t.hero.topics
        .map(function (topic) {
          return '<span class="topic-chip">' + escapeHtml(topic) + "</span>";
        })
        .join("");
    }

    renderCarousel();

    // Research section
    setText("#research-heading", t.research.heading);
    setText("#research-lead", t.research.lead);
    var threadGrid = document.getElementById("thread-grid");
    if (threadGrid) {
      threadGrid.innerHTML = t.research.threads
        .map(function (item) {
          return (
            '<article class="thread-card">' +
            '<h3 class="thread-title">' +
            escapeHtml(item.title) +
            "</h3>" +
            '<p class="thread-copy">' +
            escapeHtml(item.body) +
            "</p>" +
            "</article>"
          );
        })
        .join("");
    }

    // Software / Projects section
    setText("#software-heading", t.software.heading);
    setText("#software-lead", t.software.lead);
    var swGrid = document.getElementById("software-grid");
    if (swGrid) {
      swGrid.innerHTML = data.software
        .map(function (sw) {
          return (
            '<article class="software-card">' +
            (sw.logo
              ? '<img class="software-logo" src="' +
                escapeHtml(sw.logo) +
                '" alt="' +
                escapeHtml(sw.name) +
                ' logo" loading="lazy">'
              : "") +
            '<div class="software-top">' +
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

    // Visitor statistics panel (never overwrite live Vercount values)
    if (t.visitors) {
      setText("#visitor-heading", t.visitors.heading);
      setText("#visitor-desc", t.visitors.desc);
      setText("#visitor-pv-label", t.visitors.pvLabel);
      setText("#visitor-uv-label", t.visitors.uvLabel);
      setText("#visitor-flags-label", t.visitors.flagsLabel);
      var flagsImg = document.getElementById("visitor-flags-img");
      if (flagsImg) flagsImg.setAttribute("alt", t.visitors.flagsAlt);
      var mapBtn = document.getElementById("visitor-map-btn");
      if (mapBtn) {
        mapBtn.setAttribute("aria-label", t.visitors.mapAria);
        mapBtn.setAttribute("data-lightbox-alt", t.visitors.mapAlt);
        mapBtn.setAttribute("data-lightbox-title", t.visitors.mapTitle);
      }
      var mapImg = document.getElementById("visitor-map-img");
      if (mapImg) mapImg.setAttribute("alt", t.visitors.mapAlt);
    }

    // Footer
    setText("#footer-name", t.brand);
    setText("#footer-affiliation", t.footer.affiliation);
    setText("#footer-updated", t.footer.updated);
    setText("#footer-github", t.hero.secondaryAction);
    setText("#footer-scholar", t.hero.primaryAction);
  }

  function renderPublications() {
    var t = data.copy[state.lang].publications;
    setText("#publications-heading", t.heading);
    setText("#publications-lead", t.lead);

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
            renderPublicationCards(bioPubs, t) +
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
            renderPublicationCards(tdaPubs, t) +
            "</ul>" +
            "</div>"
        );
      }
      containerEl.innerHTML = groupsHtml.join("");
      return;
    }

    containerEl.innerHTML =
      '<ul class="pub-list">' + renderPublicationCards(pubs, t) + "</ul>";
  }

  function renderAll() {
    renderHeroAndStaticCopy();
    renderPublications();
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderAll();
    syncAutoSlide();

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

    var carousel = document.getElementById("hero-carousel");
    if (carousel) {
      carousel.addEventListener("pointerenter", function (event) {
        if (event.pointerType === "mouse") {
          state.hoverPaused = true;
          syncAutoSlide();
        }
      });

      carousel.addEventListener("pointerleave", function (event) {
        if (event.pointerType === "mouse") {
          state.hoverPaused = false;
          syncAutoSlide();
        }
      });

      carousel.addEventListener("focusin", function () {
        state.focusPaused = true;
        syncAutoSlide();
      });

      carousel.addEventListener("focusout", function () {
        window.setTimeout(function () {
          state.focusPaused = carousel.contains(document.activeElement);
          syncAutoSlide();
        }, 0);
      });
    }

    var viewport = document.getElementById("carousel-viewport");
    if (viewport) {
      var touchStartX = null;
      var touchStartY = null;

      viewport.addEventListener(
        "touchstart",
        function (event) {
          if (event.touches && event.touches.length === 1) {
            touchStartX = event.touches[0].clientX;
            touchStartY = event.touches[0].clientY;
          }
        },
        { passive: true }
      );

      viewport.addEventListener(
        "touchend",
        function (event) {
          if (touchStartX === null || !event.changedTouches || !event.changedTouches.length) {
            return;
          }
          var dx = event.changedTouches[0].clientX - touchStartX;
          var dy = event.changedTouches[0].clientY - touchStartY;
          touchStartX = null;
          touchStartY = null;

          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            goToSlide(state.slideIndex + (dx < 0 ? 1 : -1));
          }
        },
        { passive: true }
      );
    }

    var prevBtn = document.getElementById("carousel-prev");
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goToSlide(state.slideIndex - 1);
      });
    }

    var nextBtn = document.getElementById("carousel-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goToSlide(state.slideIndex + 1);
      });
    }

    var toggleSlideBtn = document.getElementById("carousel-toggle");
    if (toggleSlideBtn) {
      toggleSlideBtn.addEventListener("click", function () {
        state.manualPaused = !state.manualPaused;
        updateCarouselView();
        syncAutoSlide();
      });
    }

    var dotsEl = document.getElementById("carousel-dots");
    if (dotsEl) {
      dotsEl.addEventListener("click", function (event) {
        var dot = event.target.closest("[data-slide-index]");
        if (!dot) return;
        var idx = parseInt(dot.getAttribute("data-slide-index"), 10);
        if (!isNaN(idx)) {
          goToSlide(idx);
        }
      });
    }

    document.addEventListener("visibilitychange", syncAutoSlide);

    var pubFilters = document.getElementById("pub-filters");
    if (pubFilters) {
      pubFilters.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-filter]");
        if (!btn) return;
        state.filter = btn.getAttribute("data-filter") || "all";
        renderPublications();
      });
    }

    document.addEventListener("click", function (event) {
      var lbBtn = event.target.closest("[data-lightbox-src]");
      if (lbBtn) {
        openLightbox(
          lbBtn.getAttribute("data-lightbox-src"),
          lbBtn.getAttribute("data-lightbox-alt"),
          lbBtn.getAttribute("data-lightbox-title"),
          lbBtn.getAttribute("data-lightbox-theme")
        );
        return;
      }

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

    var dialog = document.getElementById("figure-lightbox");
    var closeBtn = document.getElementById("lightbox-close");
    if (dialog && closeBtn) {
      closeBtn.addEventListener("click", closeLightbox);

      dialog.addEventListener("click", function (event) {
        if (event.target === dialog) {
          closeLightbox();
        }
      });

      dialog.addEventListener("close", function () {
        state.lightboxOpen = false;
        syncAutoSlide();
      });
    }
  });
})();
