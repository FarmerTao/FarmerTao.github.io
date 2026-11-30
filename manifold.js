/**
 * Interactive soft-interval Mapper manifold plate.
 * Visualizes a bifurcating high-dimensional point cloud projected onto a filter axis,
 * covered by overlapping Gaussian intervals, and collapsed into a Mapper nerve graph.
 */
(function () {
  "use strict";

  function createRng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function gaussian(rng) {
    var u1 = Math.max(1e-7, rng());
    var u2 = rng();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  }

  function buildManifold(seed) {
    var rng = createRng(seed);
    var points = [];
    var i;

    // Stem branch (left -> split)
    for (i = 0; i < 42; i++) {
      var t0 = i / 41;
      var x0 = 0.1 + t0 * 0.34 + gaussian(rng) * 0.015;
      var y0 = 0.52 + Math.sin(t0 * 2.1) * 0.03 + gaussian(rng) * 0.042;
      points.push({ x: x0, y: y0, branch: 0 });
    }

    // Upper high-risk / folded branch
    for (i = 0; i < 38; i++) {
      var t1 = i / 37;
      var x1 = 0.42 + t1 * 0.46 + gaussian(rng) * 0.016;
      var y1 = 0.51 - Math.pow(t1, 0.82) * 0.29 + Math.sin(t1 * 3.0) * 0.02 + gaussian(rng) * 0.036;
      points.push({ x: x1, y: y1, branch: 1 });
    }

    // Lower steady branch
    for (i = 0; i < 38; i++) {
      var t2 = i / 37;
      var x2 = 0.42 + t2 * 0.46 + gaussian(rng) * 0.016;
      var y2 = 0.53 + Math.pow(t2, 0.85) * 0.27 + Math.cos(t2 * 2.5) * 0.018 + gaussian(rng) * 0.036;
      points.push({ x: x2, y: y2, branch: 2 });
    }

    return points;
  }

  function computeNerve(points, shiftX) {
    // Define 5 soft interval centers along the filter function f(x) = x
    var centers = [0.16, 0.34, 0.52, 0.70, 0.84].map(function (c, idx) {
      return c + shiftX * (0.045 - idx * 0.004);
    });
    var sigma = 0.092;
    var threshold = 0.34;

    // Assign points to soft covers and split into upper/lower connected components after bifurcation
    var coverMeta = [];
    var nodes = [];

    centers.forEach(function (center, ci) {
      var upper = [];
      var lower = [];
      var all = [];

      points.forEach(function (pt, pi) {
        var dx = (pt.x - center) / sigma;
        var w = Math.exp(-0.5 * dx * dx);
        if (w >= threshold) {
          all.push({ pt: pt, idx: pi, w: w });
          if (pt.y < 0.52) {
            upper.push({ pt: pt, idx: pi, w: w });
          } else {
            lower.push({ pt: pt, idx: pi, w: w });
          }
        }
      });

      var isSplit = center > 0.44 && upper.length >= 4 && lower.length >= 4;
      var groups = isSplit ? [upper, lower] : [all];

      var groupIds = [];
      groups.forEach(function (grp) {
        if (grp.length < 3) return;
        var sumW = 0;
        var sx = 0;
        var sy = 0;
        var memberSet = new Set();
        grp.forEach(function (entry) {
          sumW += entry.w;
          sx += entry.pt.x * entry.w;
          sy += entry.pt.y * entry.w;
          memberSet.add(entry.idx);
        });
        var id = nodes.length;
        nodes.push({
          id: id,
          coverIndex: ci,
          x: sx / sumW,
          y: sy / sumW,
          size: grp.length,
          members: memberSet,
          splitBranch: isSplit ? (grp === upper ? "upper" : "lower") : "stem"
        });
        groupIds.push(id);
      });

      coverMeta.push({
        center: center,
        sigma: sigma,
        nodeIds: groupIds
      });
    });

    // Nerve edges between nodes whose soft intervals share points
    var edges = [];
    for (var i = 0; i < nodes.length; i++) {
      for (var j = i + 1; j < nodes.length; j++) {
        if (Math.abs(nodes[i].coverIndex - nodes[j].coverIndex) > 1) continue;
        var overlap = 0;
        nodes[i].members.forEach(function (m) {
          if (nodes[j].members.has(m)) overlap += 1;
        });
        if (overlap >= 2) {
          edges.push({ a: nodes[i], b: nodes[j], weight: overlap });
        }
      }
    }

    return { covers: coverMeta, nodes: nodes, edges: edges };
  }

  window.initManifoldPlate = function initManifoldPlate(canvas, options) {
    if (!canvas || !canvas.getContext) return null;
    var ctx = canvas.getContext("2d");
    var prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var seed = 202604;
    var points = buildManifold(seed);
    var showCover = options && typeof options.showCover === "boolean" ? options.showCover : true;
    var pointerShift = 0;
    var targetShift = 0;
    var settleProgress = prefersReduced ? 1 : 0;
    var startTime = null;
    var rafId = null;

    var width = 400;
    var height = 300;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      draw();
    }

    function px(nx) {
      return 18 + nx * (width - 36);
    }

    function py(ny) {
      return 16 + ny * (height - 40);
    }

    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Subtle filter axis baseline at bottom
      var axisY = height - 18;
      ctx.strokeStyle = "#DCE4EC";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(22, axisY);
      ctx.lineTo(width - 22, axisY);
      ctx.stroke();

      var nerve = computeNerve(points, pointerShift);

      // Soft implicit cover bands
      if (showCover) {
        nerve.covers.forEach(function (cov, idx) {
          var cx = px(cov.center);
          var rx = cov.sigma * 1.45 * (width - 36);
          var isEven = idx % 2 === 0;
          var grad = ctx.createLinearGradient(cx - rx, 0, cx + rx, 0);
          var rgb = isEven ? "46, 111, 94" : "27, 79, 114";
          grad.addColorStop(0, "rgba(" + rgb + ", 0)");
          grad.addColorStop(0.5, "rgba(" + rgb + ", 0.11)");
          grad.addColorStop(1, "rgba(" + rgb + ", 0)");

          ctx.fillStyle = grad;
          ctx.fillRect(cx - rx, 12, rx * 2, axisY - 12);

          // Gaussian tick mark on filter axis
          ctx.strokeStyle = "rgba(" + rgb + ", 0.5)";
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(cx, axisY - 4);
          ctx.lineTo(cx, axisY + 4);
          ctx.stroke();
        });
      }

      // Raw point cloud
      points.forEach(function (pt) {
        ctx.fillStyle = "rgba(22, 32, 42, 0.24)";
        ctx.beginPath();
        ctx.arc(px(pt.x), py(pt.y), 2.1, 0, Math.PI * 2);
        ctx.fill();
      });

      // Nerve edges (single deliberate settle animation on first load)
      var edgeAlpha = Math.min(1, settleProgress);
      if (edgeAlpha > 0.01) {
        nerve.edges.forEach(function (edge) {
          var ax = px(edge.a.x);
          var ay = py(edge.a.y);
          var bx = px(edge.b.x);
          var by = py(edge.b.y);
          var ex = ax + (bx - ax) * edgeAlpha;
          var ey = ay + (by - ay) * edgeAlpha;

          ctx.strokeStyle = "rgba(27, 79, 114, 0.72)";
          ctx.lineWidth = Math.min(2.8, 1.3 + edge.weight * 0.14);
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(ex, ey);
          ctx.stroke();
        });
      }

      // Nerve cluster nodes
      nerve.nodes.forEach(function (node) {
        var r = (4.8 + Math.sqrt(node.size) * 0.75) * (0.65 + 0.35 * edgeAlpha);
        var nx = px(node.x);
        var ny = py(node.y);
        var fill = node.splitBranch === "upper" ? "#2E6F5E" : "#1B4F72";

        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(nx, ny, r + 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.arc(nx, ny, r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function step(timestamp) {
      if (startTime === null) startTime = timestamp;
      if (settleProgress < 1) {
        var elapsed = timestamp - startTime;
        settleProgress = Math.min(1, elapsed / 750);
      }
      var diff = targetShift - pointerShift;
      if (Math.abs(diff) > 0.002) {
        pointerShift += diff * 0.14;
      } else {
        pointerShift = targetShift;
      }

      draw();

      if (settleProgress < 1 || Math.abs(targetShift - pointerShift) > 0.002) {
        rafId = window.requestAnimationFrame(step);
      } else {
        rafId = null;
      }
    }

    function scheduleFrame() {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(step);
      }
    }

    canvas.addEventListener("pointermove", function (event) {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      var norm = (event.clientX - rect.left) / rect.width;
      targetShift = (norm - 0.5) * 1.4;
      if (prefersReduced) {
        pointerShift = targetShift;
        draw();
      } else {
        scheduleFrame();
      }
    });

    canvas.addEventListener("pointerleave", function () {
      targetShift = 0;
      if (prefersReduced) {
        pointerShift = 0;
        draw();
      } else {
        scheduleFrame();
      }
    });

    if (window.ResizeObserver) {
      var ro = new ResizeObserver(resize);
      ro.observe(canvas);
    } else {
      window.addEventListener("resize", resize);
    }

    resize();
    if (!prefersReduced) {
      scheduleFrame();
    }

    return {
      setShowCover: function (val) {
        showCover = Boolean(val);
        draw();
      },
      resample: function () {
        seed = (seed + 7919) >>> 0;
        points = buildManifold(seed);
        if (!prefersReduced) {
          settleProgress = 0;
          startTime = null;
          scheduleFrame();
        } else {
          draw();
        }
      }
    };
  };
})();
