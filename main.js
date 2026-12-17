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

  // GitHub star badges (counts via shields.io JSON: CORS-enabled, no GitHub API rate limit)
  var GH_MARK_ICON =
    '<svg class="gh-mark" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg>';
  var GH_STAR_ICON =
    '<svg class="gh-star-icon" width="12" height="12" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"/></svg>';
  var starState = {}; // "owner/repo" -> display string (non-zero only)

  function githubRepoFromUrl(url) {
    var m = /^https:\/\/github\.com\/([\w.-]+\/[\w.-]+?)(?:\.git)?\/?$/.exec(String(url || ""));
    return m ? m[1] : null;
  }

  function starBadgeHtml(repo) {
    if (!repo) return "";
    var v = starState[repo];
    return (
      '<span class="gh-stars" data-gh-repo="' +
      escapeHtml(repo) +
      '" title="GitHub stars"' +
      (v ? "" : " hidden") +
      ">" +
      GH_STAR_ICON +
      '<span class="gh-stars-count">' +
      (v ? escapeHtml(v) : "") +
      "</span></span>"
    );
  }

  function applyStars() {
    var els = document.querySelectorAll("[data-gh-repo]");
    Array.prototype.forEach.call(els, function (el) {
      var v = starState[el.getAttribute("data-gh-repo")];
      if (!v) return;
      var countEl = el.querySelector(".gh-stars-count");
      if (countEl) countEl.textContent = v;
      el.hidden = false;
    });
  }

  function loadGithubStars() {
    var repos = {};
    data.publications.forEach(function (p) {
      var r = p.links && githubRepoFromUrl(p.links.code);
      if (r) repos[r] = true;
    });
    (data.software || []).forEach(function (sw) {
      var r = githubRepoFromUrl(sw.url);
      if (r) repos[r] = true;
    });
    var list = Object.keys(repos);
    if (!list.length) return;

    var CACHE_KEY = "farmertao_gh_stars_v1";
    var cached = null;
    try {
      cached = JSON.parse(window.localStorage.getItem(CACHE_KEY) || "null");
    } catch (err) {
      cached = null;
    }
    if (cached && cached.stars && typeof cached.stars === "object") {
      list.forEach(function (r) {
        if (cached.stars[r]) starState[r] = String(cached.stars[r]);
      });
      applyStars();
      if (cached.ts && Date.now() - cached.ts < 3600000) return;
    }

    Promise.all(
      list.map(function (r) {
        return fetch("https://img.shields.io/github/stars/" + r + ".json")
          .then(function (resp) {
            if (!resp.ok) throw new Error("HTTP " + resp.status);
            return resp.json();
          })
          .then(function (json) {
            var v = String((json && (json.value || json.message)) || "");
            // Keep counts like "578" or "1.2k"; skip zero and error messages
            if (/^\d+(\.\d+)?[kKmM]?$/.test(v) && v !== "0") starState[r] = v;
            else delete starState[r];
          })
          .catch(function () {
            // Keep any cached value
          });
      })
    ).then(function () {
      applyStars();
      try {
        window.localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), stars: starState }));
      } catch (err) {
        // Ignore storage errors
      }
    });
  }

  var visitorState = {
    counts: {},
    liveVisitor: null,
    mapPathsLoaded: false
  };

  function millerY(latDeg) {
    var lat = Math.max(-56, Math.min(80, latDeg)) * (Math.PI / 180);
    return 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * lat));
  }

  var MILLER_MAX = millerY(80);
  var MILLER_MIN = millerY(-56);

  function projectMiller(lat, lon) {
    var x = 14 + ((lon + 180) / 360) * (786 - 14);
    var y = 14 + ((MILLER_MAX - millerY(lat)) / (MILLER_MAX - MILLER_MIN)) * (386 - 14);
    return {
      x: Math.round(x * 10) / 10,
      y: Math.round(y * 10) / 10
    };
  }

  function mapGeoToHubKey(geo) {
    var code = String(geo.code || "").toUpperCase();
    var lat = Number(geo.lat);
    var lon = Number(geo.lon);

    if (code === "TW") return "loc_taipei";
    if (code === "HK" || code === "MO") return "loc_cn_south";
    if (code === "CN") {
      if (lat >= 35) return "loc_cn_north";
      if (lat < 26.5 || lon < 110) return "loc_cn_south";
      return "loc_cn_east";
    }
    if (code === "JP" || code === "KR") return "loc_jp_kr";
    if (code === "SG" || code === "MY" || code === "TH" || code === "VN" || code === "ID" || code === "PH") {
      return "loc_sea";
    }
    if (code === "IN" || code === "PK" || code === "BD" || code === "LK") return "loc_south_asia";
    if (code === "US" || code === "CA") return lon < -98 ? "loc_us_west" : "loc_us_east";
    if (code === "GB" || code === "IE") return "loc_uk_ie";
    if (code === "AU" || code === "NZ") return "loc_oceania";
    if (code === "BR" || code === "MX" || code === "AR" || code === "CL" || code === "CO" || code === "PE") {
      return "loc_latam";
    }
    var euCodes = {
      DE: 1, FR: 1, CH: 1, NL: 1, BE: 1, ES: 1, IT: 1, AT: 1,
      SE: 1, NO: 1, DK: 1, FI: 1, PL: 1, CZ: 1, PT: 1, GR: 1
    };
    if (euCodes[code] || (isFinite(lat) && isFinite(lon) && lat >= 35 && lon >= -12 && lon <= 40)) {
      return "loc_eu_west";
    }

    var hubs = data.visitorHubs || [];
    var bestKey = hubs.length ? hubs[0].key : "loc_cn_east";
    var bestDist = Infinity;
    if (isFinite(lat) && isFinite(lon)) {
      hubs.forEach(function (h) {
        var dLat = h.lat - lat;
        var dLon = h.lon - lon;
        var dist = dLat * dLat + dLon * dLon;
        if (dist < bestDist) {
          bestDist = dist;
          bestKey = h.key;
        }
      });
    }
    return bestKey;
  }

  function ensureBaseWorldPaths() {
    if (visitorState.mapPathsLoaded) return;
    var mapData = window.WORLD_MAP_DATA;
    if (!mapData) return;

    var gratEl = document.getElementById("visitor-map-graticule");
    var eqEl = document.getElementById("visitor-map-equator");
    var landEl = document.getElementById("visitor-map-land");
    if (gratEl && mapData.graticulePath) gratEl.setAttribute("d", mapData.graticulePath);
    if (eqEl && mapData.equatorPath) eqEl.setAttribute("d", mapData.equatorPath);
    if (landEl && mapData.landPath) landEl.setAttribute("d", mapData.landPath);
    visitorState.mapPathsLoaded = true;
  }

  function renderVisitorMapAndLocations() {
    ensureBaseWorldPaths();

    var hubs = data.visitorHubs || [];
    var t = data.copy[state.lang].visitors;
    var active = [];

    hubs.forEach(function (hub) {
      var cnt = Number(visitorState.counts[hub.key] || 0);
      if (cnt > 0) {
        var isLive = Boolean(visitorState.liveVisitor && visitorState.liveVisitor.hubKey === hub.key);
        var lat = isLive && isFinite(visitorState.liveVisitor.lat) ? visitorState.liveVisitor.lat : hub.lat;
        var lon = isLive && isFinite(visitorState.liveVisitor.lon) ? visitorState.liveVisitor.lon : hub.lon;
        var label = (hub.label && hub.label[state.lang]) || hub.key;
        if (isLive && visitorState.liveVisitor.city && state.lang === "en") {
          label = visitorState.liveVisitor.city;
        }
        active.push({
          key: hub.key,
          label: label,
          count: cnt,
          lat: lat,
          lon: lon,
          isLive: isLive
        });
      }
    });

    active.sort(function (a, b) {
      return b.count - a.count;
    });

    var listEl = document.getElementById("visitor-loc-list");
    if (listEl) {
      if (!active.length) {
        listEl.innerHTML =
          '<li class="visitor-loc-empty">' + escapeHtml((t && t.locEmpty) || "Detecting visitor locations…") + "</li>";
      } else {
        listEl.innerHTML = active
          .slice(0, 8)
          .map(function (item) {
            return (
              '<li class="visitor-loc-chip">' +
              '<span class="visitor-loc-dot" aria-hidden="true"></span>' +
              '<span class="visitor-loc-name">' +
              escapeHtml(item.label) +
              "</span>" +
              '<span class="visitor-loc-count">' +
              escapeHtml(String(item.count)) +
              "</span>" +
              "</li>"
            );
          })
          .join("");
      }
    }

    var pinsEl = document.getElementById("visitor-map-pins");
    if (pinsEl) {
      var svgNS = "http://www.w3.org/2000/svg";
      while (pinsEl.firstChild) pinsEl.removeChild(pinsEl.firstChild);

      active.forEach(function (item) {
        var pt = projectMiller(item.lat, item.lon);
        var coreR = Math.min(7, 3.8 + Math.log(item.count + 1) * 0.9);
        var haloR = coreR + 6;

        var g = document.createElementNS(svgNS, "g");
        g.setAttribute("class", "map-pin");
        g.setAttribute("tabindex", "0");
        g.setAttribute("role", "button");
        g.setAttribute("aria-label", item.label + ": " + item.count);
        g.setAttribute("data-pin-label", item.label);
        g.setAttribute("data-pin-count", String(item.count));
        g.setAttribute("data-pin-x", String(pt.x));
        g.setAttribute("data-pin-y", String(pt.y));

        var halo = document.createElementNS(svgNS, "circle");
        halo.setAttribute("cx", String(pt.x));
        halo.setAttribute("cy", String(pt.y));
        halo.setAttribute("r", String(Math.round(haloR * 10) / 10));
        halo.setAttribute("fill", "#B85636");
        halo.setAttribute("fill-opacity", "0.18");
        g.appendChild(halo);

        if (item.isLive) {
          var pulse = document.createElementNS(svgNS, "circle");
          pulse.setAttribute("class", "map-pin-pulse");
          pulse.setAttribute("cx", String(pt.x));
          pulse.setAttribute("cy", String(pt.y));
          pulse.setAttribute("r", String(Math.round((coreR + 5.5) * 10) / 10));
          pulse.setAttribute("fill", "none");
          pulse.setAttribute("stroke", "#B85636");
          pulse.setAttribute("stroke-width", "1.4");
          pulse.setAttribute("stroke-opacity", "0.55");
          g.appendChild(pulse);
        }

        var core = document.createElementNS(svgNS, "circle");
        core.setAttribute("class", "map-pin-core");
        core.setAttribute("cx", String(pt.x));
        core.setAttribute("cy", String(pt.y));
        core.setAttribute("r", String(Math.round(coreR * 10) / 10));
        core.setAttribute("fill", "#B85636");
        core.setAttribute("stroke", "#FAF8F2");
        core.setAttribute("stroke-width", "1.6");
        g.appendChild(core);

        pinsEl.appendChild(g);
      });
    }
  }

  function fetchJsonWithTimeout(url, timeoutMs) {
    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var timer = controller
      ? window.setTimeout(function () {
          controller.abort();
        }, timeoutMs || 4500)
      : null;
    var opts = { cache: "no-store" };
    if (controller) opts.signal = controller.signal;
    return fetch(url, opts)
      .then(function (resp) {
        if (timer !== null) window.clearTimeout(timer);
        if (!resp.ok) throw new Error("HTTP " + resp.status);
        return resp.json();
      })
      .catch(function (err) {
        if (timer !== null) window.clearTimeout(timer);
        throw err;
      });
  }

  function detectVisitorGeo() {
    return fetchJsonWithTimeout("https://get.geojs.io/v1/ip/geo.json", 4500)
      .then(function (g) {
        if (!g || !isFinite(Number(g.latitude)) || !isFinite(Number(g.longitude))) {
          throw new Error("Invalid geojs response");
        }
        return {
          code: g.country_code || "",
          city: String(g.city || "").trim().slice(0, 40),
          region: String(g.region || "").trim().slice(0, 40),
          lat: Number(g.latitude),
          lon: Number(g.longitude)
        };
      })
      .catch(function () {
        return fetchJsonWithTimeout("https://ipwho.is/", 4500).then(function (g) {
          if (!g || g.success === false || !isFinite(Number(g.latitude)) || !isFinite(Number(g.longitude))) {
            throw new Error("Invalid ipwho response");
          }
          return {
            code: g.country_code || "",
            city: String(g.city || "").trim().slice(0, 40),
            region: String(g.region || "").trim().slice(0, 40),
            lat: Number(g.latitude),
            lon: Number(g.longitude)
          };
        });
      });
  }

  function initVisitorGeoTracking() {
    ensureBaseWorldPaths();

    var hubs = data.visitorHubs || [];
    var ns = data.abacusNamespace || "farmertao.github.io";
    if (!hubs.length) return;

    try {
      var cachedRaw = window.localStorage.getItem("farmertao_hub_counts_v1");
      if (cachedRaw) {
        var parsed = JSON.parse(cachedRaw);
        if (parsed && typeof parsed === "object") {
          hubs.forEach(function (h) {
            var v = parseInt(parsed[h.key], 10);
            if (isFinite(v) && v > 0) visitorState.counts[h.key] = v;
          });
        }
      }
    } catch (err) {
      // Ignore storage errors
    }

    renderVisitorMapAndLocations();

    var alreadyHitKey = null;
    var cacheFresh = false;
    try {
      alreadyHitKey = window.sessionStorage.getItem("farmertao_hub_hit_v1");
      var ts = parseInt(window.sessionStorage.getItem("farmertao_hub_cache_ts_v1") || "0", 10);
      cacheFresh = Boolean(ts && Date.now() - ts < 60000 && Object.keys(visitorState.counts).length > 0);
    } catch (err) {
      // Ignore storage errors
    }

    detectVisitorGeo()
      .then(function (geo) {
        var hubKey = mapGeoToHubKey(geo);
        visitorState.liveVisitor = {
          hubKey: hubKey,
          city: geo.city,
          lat: geo.lat,
          lon: geo.lon
        };
        visitorState.counts[hubKey] = Math.max(1, Number(visitorState.counts[hubKey] || 0));
        renderVisitorMapAndLocations();
        return hubKey;
      })
      .catch(function () {
        return null;
      })
      .then(function (detectedHubKey) {
        var hitPromise = Promise.resolve();
        if (detectedHubKey && !alreadyHitKey) {
          hitPromise = fetchJsonWithTimeout(
            "https://abacus.jasoncameron.dev/hit/" + encodeURIComponent(ns) + "/" + encodeURIComponent(detectedHubKey),
            5000
          )
            .then(function (res) {
              var val = parseInt(res && res.value, 10);
              if (isFinite(val) && val > 0) {
                visitorState.counts[detectedHubKey] = val;
              }
              try {
                window.sessionStorage.setItem("farmertao_hub_hit_v1", detectedHubKey);
              } catch (err) {
                // Ignore storage errors
              }
            })
            .catch(function () {
              // Keep optimistic local count
            });
        }

        return hitPromise.then(function () {
          if (cacheFresh) {
            renderVisitorMapAndLocations();
            return;
          }

          var remaining = hubs.filter(function (h) {
            return !(detectedHubKey && !alreadyHitKey && h.key === detectedHubKey);
          });

          return Promise.all(
            remaining.map(function (h) {
              return fetchJsonWithTimeout(
                "https://abacus.jasoncameron.dev/get/" + encodeURIComponent(ns) + "/" + encodeURIComponent(h.key),
                5000
              )
                .then(function (res) {
                  var val = parseInt(res && res.value, 10);
                  if (isFinite(val) && val >= 0) {
                    visitorState.counts[h.key] = val;
                  }
                })
                .catch(function () {
                  // Ignore per-hub fetch failure
                });
            })
          ).then(function () {
            if (visitorState.liveVisitor && visitorState.liveVisitor.hubKey) {
              var lk = visitorState.liveVisitor.hubKey;
              visitorState.counts[lk] = Math.max(1, Number(visitorState.counts[lk] || 0));
            }
            try {
              window.localStorage.setItem("farmertao_hub_counts_v1", JSON.stringify(visitorState.counts));
              window.sessionStorage.setItem("farmertao_hub_cache_ts_v1", String(Date.now()));
            } catch (err) {
              // Ignore storage errors
            }
            renderVisitorMapAndLocations();
          });
        });
      });
  }

  function openVisitorMapLightbox() {
    var svgEl = document.getElementById("visitor-world-svg");
    if (!svgEl) return;
    var clone = svgEl.cloneNode(true);
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("width", "1200");
    clone.setAttribute("height", "600");
    var xml = new XMLSerializer().serializeToString(clone);
    var dataUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
    var v = data.copy[state.lang].visitors || {};
    openLightbox(dataUrl, v.mapAlt || "Global visitor map", v.mapTitle || "Global visitor locations", "light");
  }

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
            '<a class="action-chip action-chip--gh" href="' +
              escapeHtml(pub.links.code) +
              '" target="_blank" rel="noopener noreferrer">' +
              GH_MARK_ICON +
              "<span>" +
              escapeHtml(t.actions.code) +
              "</span>" +
              starBadgeHtml(githubRepoFromUrl(pub.links.code)) +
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
    setText('[data-nav="blog"]', t.nav.blog);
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
      if (state.lang === "zh") {
        if (data.profile.cvUrlZh) {
          btns.push(
            '<a class="btn btn--secondary" href="' +
              escapeHtml(data.profile.cvUrlZh) +
              '" target="_blank" rel="noopener noreferrer">' +
              escapeHtml(t.hero.cvZhAction || "中文简历") +
              "</a>"
          );
        }
        if (data.profile.cvUrl) {
          btns.push(
            '<a class="btn btn--secondary" href="' +
              escapeHtml(data.profile.cvUrl) +
              '" target="_blank" rel="noopener noreferrer">' +
              escapeHtml(t.hero.cvAction || "英文简历") +
              "</a>"
          );
        }
      } else {
        if (data.profile.cvUrl) {
          btns.push(
            '<a class="btn btn--secondary" href="' +
              escapeHtml(data.profile.cvUrl) +
              '" target="_blank" rel="noopener noreferrer">' +
              escapeHtml(t.hero.cvAction || "CV (EN)") +
              "</a>"
          );
        }
        if (data.profile.cvUrlZh) {
          btns.push(
            '<a class="btn btn--secondary" href="' +
              escapeHtml(data.profile.cvUrlZh) +
              '" target="_blank" rel="noopener noreferrer">' +
              escapeHtml(t.hero.cvZhAction || "CV (中文)") +
              "</a>"
          );
        }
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
            escapeHtml(sw.demo || sw.url) +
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
            '<div class="software-foot">' +
            '<div class="software-links">' +
            (sw.demo
              ? '<a class="software-link" href="' +
                escapeHtml(sw.demo) +
                '" target="_blank" rel="noopener noreferrer">' +
                escapeHtml(t.software.demoLink || "Live site") +
                "</a>"
              : "") +
            '<a class="software-link" href="' +
            escapeHtml(sw.url) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(t.software.repoLink) +
            "</a>" +
            "</div>" +
            starBadgeHtml(githubRepoFromUrl(sw.url)) +
            "</div>" +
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
      setText("#visitor-loc-label", t.visitors.locLabel);
      var expandBtn = document.getElementById("visitor-map-expand");
      if (expandBtn) expandBtn.setAttribute("aria-label", t.visitors.mapAria);
      var worldSvg = document.getElementById("visitor-world-svg");
      if (worldSvg) worldSvg.setAttribute("aria-label", t.visitors.mapAlt);
      renderVisitorMapAndLocations();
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

  var blogState = { posts: null, error: false };

  function formatBlogDate(iso) {
    var d = new Date(String(iso) + "T00:00:00Z");
    if (isNaN(d.getTime())) return String(iso || "");
    try {
      return new Intl.DateTimeFormat(state.lang === "zh" ? "zh-CN" : "en-US", {
        year: "numeric",
        month: state.lang === "zh" ? "long" : "short",
        day: "numeric",
        timeZone: "UTC"
      }).format(d);
    } catch (err) {
      return String(iso);
    }
  }

  function renderBlogPreview() {
    var t = data.copy[state.lang].blog;
    if (!t) return;
    setText("#blog-heading", t.heading);
    setText("#blog-lead", t.lead);
    setText("#blog-all-label", t.allPosts);

    var grid = document.getElementById("blog-grid");
    if (!grid) return;
    if (blogState.error) {
      grid.innerHTML = '<p class="blog-empty">' + escapeHtml(t.loadError) + "</p>";
      return;
    }
    if (!blogState.posts) return;
    if (!blogState.posts.length) {
      grid.innerHTML = '<p class="blog-empty">' + escapeHtml(t.empty) + "</p>";
      return;
    }
    grid.innerHTML = blogState.posts
      .slice(0, 3)
      .map(function (p) {
        var title =
          p.title && typeof p.title === "object"
            ? p.title[state.lang] || p.title.en || p.title.zh || ""
            : p.title || "";
        var summary =
          p.summary && typeof p.summary === "object"
            ? p.summary[state.lang] || p.summary.en || p.summary.zh || ""
            : p.summary || "";
        var rawTags =
          p.tags && !Array.isArray(p.tags) && typeof p.tags === "object"
            ? p.tags[state.lang] || p.tags.en || p.tags.zh || []
            : p.tags;
        var tags = Array.isArray(rawTags) && rawTags.length
          ? '<ul class="blog-tags">' +
            rawTags
              .map(function (tag) {
                return '<li class="blog-tag">' + escapeHtml(tag) + "</li>";
              })
              .join("") +
            "</ul>"
          : "";
        return (
          '<a class="blog-card" href="blog/?p=' + encodeURIComponent(p.slug) + '">' +
          '<time class="blog-date" datetime="' + escapeHtml(p.date || "") + '">' +
          escapeHtml(formatBlogDate(p.date)) +
          "</time>" +
          '<h3 class="blog-card-title">' + escapeHtml(title) + "</h3>" +
          (summary ? '<p class="blog-card-summary">' + escapeHtml(summary) + "</p>" : "") +
          tags +
          "</a>"
        );
      })
      .join("");
  }

  function loadBlogPosts() {
    fetch("blog/posts.json", { cache: "no-cache" })
      .then(function (resp) {
        if (!resp.ok) throw new Error("HTTP " + resp.status);
        return resp.json();
      })
      .then(function (list) {
        blogState.posts = (Array.isArray(list) ? list : [])
          .filter(function (p) {
            return p && !p.draft && typeof p.slug === "string" && /^[a-z0-9][a-z0-9-]*$/.test(p.slug) && p.title;
          })
          .sort(function (a, b) {
            return String(b.date || "").localeCompare(String(a.date || ""));
          });
        renderBlogPreview();
      })
      .catch(function () {
        blogState.error = true;
        renderBlogPreview();
      });
  }

  function renderAll() {
    renderHeroAndStaticCopy();
    renderPublications();
    renderBlogPreview();
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderAll();
    syncAutoSlide();
    loadBlogPosts();
    loadGithubStars();
    initVisitorGeoTracking();

    var mapStage = document.getElementById("visitor-map-stage");
    var mapTooltip = document.getElementById("visitor-map-tooltip");
    var mapExpandBtn = document.getElementById("visitor-map-expand");

    if (mapExpandBtn) {
      mapExpandBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        openVisitorMapLightbox();
      });
    }

    if (mapStage && mapTooltip) {
      var showPinTooltip = function (pin) {
        var label = pin.getAttribute("data-pin-label") || "";
        var count = pin.getAttribute("data-pin-count") || "";
        var px = parseFloat(pin.getAttribute("data-pin-x") || "0");
        var py = parseFloat(pin.getAttribute("data-pin-y") || "0");
        if (!label) return;
        mapTooltip.textContent = label + " · " + count;
        mapTooltip.style.left = (px / 800) * 100 + "%";
        mapTooltip.style.top = (py / 400) * 100 + "%";
        mapTooltip.hidden = false;
      };

      var hidePinTooltip = function () {
        mapTooltip.hidden = true;
      };

      mapStage.addEventListener("pointerover", function (event) {
        var pin = event.target.closest(".map-pin");
        if (pin) showPinTooltip(pin);
      });

      mapStage.addEventListener("pointerout", function (event) {
        var pin = event.target.closest(".map-pin");
        if (pin && (!event.relatedTarget || !pin.contains(event.relatedTarget))) {
          hidePinTooltip();
        }
      });

      mapStage.addEventListener("focusin", function (event) {
        var pin = event.target.closest(".map-pin");
        if (pin) showPinTooltip(pin);
      });

      mapStage.addEventListener("focusout", function (event) {
        var pin = event.target.closest(".map-pin");
        if (pin) hidePinTooltip();
      });

      mapStage.addEventListener("click", function (event) {
        if (event.target.closest("#visitor-map-expand")) return;
        var pin = event.target.closest(".map-pin");
        if (pin) {
          showPinTooltip(pin);
          return;
        }
        openVisitorMapLightbox();
      });
    }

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
