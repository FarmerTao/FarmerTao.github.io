/**
 * Interactive 2.5D Biomolecular Interaction Interface Plate.
 * Visualizes a target protein backbone (Prussian cobalt) docked against a
 * designed binder conformation (biochemical viridian) with toggleable
 * non-covalent interface contact arcs and binding-pocket halo.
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

  function catmullRom(p0, p1, p2, p3, t) {
    var t2 = t * t;
    var t3 = t2 * t;
    return (
      0.5 *
      (2 * p1 +
        (-p0 + p2) * t +
        (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
        (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
    );
  }

  function sampleSpline(anchors, stepsPerSegment) {
    var pts = [];
    var n = anchors.length;
    for (var i = 0; i < n - 1; i++) {
      var p0 = anchors[Math.max(0, i - 1)];
      var p1 = anchors[i];
      var p2 = anchors[i + 1];
      var p3 = anchors[Math.min(n - 1, i + 2)];
      for (var s = 0; s < stepsPerSegment; s++) {
        var t = s / stepsPerSegment;
        pts.push({
          x: catmullRom(p0.x, p1.x, p2.x, p3.x, t),
          y: catmullRom(p0.y, p1.y, p2.y, p3.y, t),
          z: catmullRom(p0.z, p1.z, p2.z, p3.z, t)
        });
      }
    }
    pts.push({
      x: anchors[n - 1].x,
      y: anchors[n - 1].y,
      z: anchors[n - 1].z
    });
    return pts;
  }

  function buildTargetProtein() {
    // Larger target receptor domain with a concave binding groove facing +x
    var anchors = [
      { x: -1.18, y: -0.78, z: -0.35 },
      { x: -0.82, y: -0.92, z: 0.25 },
      { x: -0.35, y: -0.68, z: 0.58 },
      { x: -0.05, y: -0.34, z: 0.32 },
      { x: -0.22, y: 0.02, z: -0.25 },
      { x: -0.58, y: 0.22, z: -0.52 },
      { x: -0.45, y: 0.58, z: -0.1 },
      { x: -0.02, y: 0.72, z: 0.42 },
      { x: 0.15, y: 0.36, z: 0.58 },
      { x: -0.18, y: 0.16, z: 0.18 },
      { x: -0.72, y: 0.48, z: 0.45 },
      { x: -1.06, y: 0.78, z: 0.08 }
    ];
    return {
      anchors: anchors,
      samples: sampleSpline(anchors, 12),
      // Residues lining the binding pocket
      interfaceIndices: [3, 4, 7, 8, 9]
    };
  }

  function buildDesignedBinder(seed) {
    var rng = createRng(seed);
    var jitter = function (amp) {
      return (rng() - 0.5) * amp;
    };

    var phase = (rng() - 0.5) * 0.45;
    var anchors = [
      { x: 0.46 + jitter(0.08), y: -0.72 + jitter(0.08), z: -0.32 + jitter(0.14) },
      { x: 0.28 + jitter(0.06), y: -0.38 + jitter(0.06), z: 0.14 + Math.sin(phase) * 0.18 },
      { x: 0.52 + jitter(0.06), y: -0.12 + jitter(0.06), z: 0.48 + jitter(0.12) },
      { x: 0.32 + jitter(0.05), y: 0.18 + jitter(0.06), z: 0.22 + Math.cos(phase) * 0.16 },
      { x: 0.48 + jitter(0.06), y: 0.46 + jitter(0.06), z: -0.26 + jitter(0.14) },
      { x: 0.88 + jitter(0.08), y: 0.64 + jitter(0.08), z: -0.38 + jitter(0.14) },
      { x: 1.06 + jitter(0.08), y: 0.18 + jitter(0.08), z: 0.18 + jitter(0.14) },
      { x: 0.92 + jitter(0.08), y: -0.36 + jitter(0.08), z: 0.46 + jitter(0.14) }
    ];

    return {
      anchors: anchors,
      samples: sampleSpline(anchors, 12),
      interfaceIndices: [1, 2, 3, 4]
    };
  }

  function computeContacts(target, binder) {
    var pairs = [];
    target.interfaceIndices.forEach(function (ti) {
      var ta = target.anchors[ti];
      var bestBi = null;
      var bestDist = Infinity;
      binder.interfaceIndices.forEach(function (bi) {
        var ba = binder.anchors[bi];
        var dx = ta.x - ba.x;
        var dy = ta.y - ba.y;
        var dz = ta.z - ba.z;
        var d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (d < bestDist) {
          bestDist = d;
          bestBi = bi;
        }
      });
      if (bestBi !== null && bestDist < 1.15) {
        pairs.push({
          tIdx: ti,
          bIdx: bestBi,
          dist: bestDist
        });
      }
    });
    return pairs;
  }

  function rotatePoint(pt, yaw, pitch) {
    var cosY = Math.cos(yaw);
    var sinY = Math.sin(yaw);
    var x1 = pt.x * cosY + pt.z * sinY;
    var z1 = -pt.x * sinY + pt.z * cosY;

    var cosP = Math.cos(pitch);
    var sinP = Math.sin(pitch);
    var y2 = pt.y * cosP - z1 * sinP;
    var z2 = pt.y * sinP + z1 * cosP;

    return { x: x1, y: y2, z: z2 };
  }

  window.initBiomoleculePlate = function initBiomoleculePlate(canvas, options) {
    if (!canvas || !canvas.getContext) return null;
    var ctx = canvas.getContext("2d");
    var prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var seed = 202611;
    var target = buildTargetProtein();
    var binder = buildDesignedBinder(seed);
    var contacts = computeContacts(target, binder);

    var showContacts =
      options && typeof options.showContacts === "boolean"
        ? options.showContacts
        : true;

    var baseYaw = 0.24;
    var basePitch = 0.16;
    var yaw = baseYaw;
    var pitch = basePitch;
    var targetYaw = baseYaw;
    var targetPitch = basePitch;

    var dockProgress = prefersReduced ? 1 : 0;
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

    function project(pt, offsetX) {
      var rot = rotatePoint(
        { x: pt.x + (offsetX || 0), y: pt.y, z: pt.z },
        yaw,
        pitch
      );
      var fov = 4.2;
      var scale = Math.min(width, height) * 0.36 * (fov / (fov - rot.z));
      return {
        sx: width * 0.5 + rot.x * scale,
        sy: height * 0.5 + rot.y * scale,
        z: rot.z,
        scale: scale
      };
    }

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      var settled = easeOutCubic(Math.min(1, dockProgress));
      var binderOffsetX = (1 - settled) * 0.42;

      // Subtle pocket envelope around interface center
      if (showContacts) {
        var pocketCenter = project({ x: 0.14, y: 0.04, z: 0.12 }, 0);
        var pocketRadius = Math.min(width, height) * 0.28;
        var halo = ctx.createRadialGradient(
          pocketCenter.sx,
          pocketCenter.sy,
          6,
          pocketCenter.sx,
          pocketCenter.sy,
          pocketRadius
        );
        halo.addColorStop(0, "rgba(46, 111, 94, 0.11)");
        halo.addColorStop(0.65, "rgba(27, 79, 114, 0.04)");
        halo.addColorStop(1, "rgba(27, 79, 114, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(pocketCenter.sx, pocketCenter.sy, pocketRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Build depth-sorted drawables: ribbon segments + residue beads
      var primitives = [];

      function pushChain(chain, offsetX, palette) {
        var samples = chain.samples;
        var projectedSamples = samples.map(function (pt) {
          return project(pt, offsetX);
        });

        for (var i = 0; i < projectedSamples.length - 1; i++) {
          var a = projectedSamples[i];
          var b = projectedSamples[i + 1];
          var avgZ = (a.z + b.z) * 0.5;
          primitives.push({
            kind: "segment",
            z: avgZ,
            a: a,
            b: b,
            color: palette.ribbon,
            highlight: palette.highlight
          });
        }

        var interfaceSet = new Set(chain.interfaceIndices);
        chain.anchors.forEach(function (anchor, idx) {
          var p = project(anchor, offsetX);
          primitives.push({
            kind: "node",
            z: p.z,
            p: p,
            isInterface: interfaceSet.has(idx),
            fill: palette.node,
            ring: palette.ring
          });
        });
      }

      pushChain(target, 0, {
        ribbon: "27, 79, 114",
        highlight: "rgba(255, 255, 255, 0.45)",
        node: "#1B4F72",
        ring: "#FFFFFF"
      });

      pushChain(binder, binderOffsetX, {
        ribbon: "46, 111, 94",
        highlight: "rgba(255, 255, 255, 0.48)",
        node: "#2E6F5E",
        ring: "#FFFFFF"
      });

      // Interface contact arcs (revealed cleanly after binder docks)
      if (showContacts && settled > 0.35) {
        var contactAlpha = Math.min(1, (settled - 0.35) / 0.65);
        contacts.forEach(function (pair) {
          var pa = project(target.anchors[pair.tIdx], 0);
          var pb = project(binder.anchors[pair.bIdx], binderOffsetX);
          primitives.push({
            kind: "contact",
            z: (pa.z + pb.z) * 0.5 + 0.08,
            a: pa,
            b: pb,
            alpha: contactAlpha
          });
        });
      }

      // Painter's algorithm back-to-front depth sort
      primitives.sort(function (u, v) {
        return u.z - v.z;
      });

      primitives.forEach(function (item) {
        var depthNorm = Math.max(0, Math.min(1, (item.z + 0.9) / 1.8));
        if (item.kind === "segment") {
          var widthPx = 4.6 + depthNorm * 3.8;
          var alpha = 0.46 + depthNorm * 0.46;

          ctx.lineCap = "round";
          ctx.lineJoin = "round";

          // Crisp light rim for overlapping ribbon clarity
          ctx.strokeStyle = "rgba(250, 251, 253, 0.85)";
          ctx.lineWidth = widthPx + 2.4;
          ctx.beginPath();
          ctx.moveTo(item.a.sx, item.a.sy);
          ctx.lineTo(item.b.sx, item.b.sy);
          ctx.stroke();

          ctx.strokeStyle = "rgba(" + item.color + ", " + alpha.toFixed(3) + ")";
          ctx.lineWidth = widthPx;
          ctx.beginPath();
          ctx.moveTo(item.a.sx, item.a.sy);
          ctx.lineTo(item.b.sx, item.b.sy);
          ctx.stroke();
        } else if (item.kind === "contact") {
          ctx.save();
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle =
            "rgba(46, 111, 94, " + (0.72 * item.alpha).toFixed(3) + ")";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(item.a.sx, item.a.sy);
          var midX = (item.a.sx + item.b.sx) * 0.5;
          var midY = (item.a.sy + item.b.sy) * 0.5 - 8;
          ctx.quadraticCurveTo(midX, midY, item.b.sx, item.b.sy);
          ctx.stroke();
          ctx.restore();
        } else if (item.kind === "node") {
          var baseR = item.isInterface ? 4.3 : 3.2;
          var radius = baseR + depthNorm * 1.9;

          ctx.fillStyle = item.ring;
          ctx.beginPath();
          ctx.arc(item.p.sx, item.p.sy, radius + 1.6, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = 0.62 + depthNorm * 0.38;
          ctx.fillStyle = item.fill;
          ctx.beginPath();
          ctx.arc(item.p.sx, item.p.sy, radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      });

      // Quiet chain legend inside bottom corner of plate
      ctx.font = '500 11.5px "Schibsted Grotesk", -apple-system, sans-serif';
      ctx.textBaseline = "middle";
      var ly = height - 16;

      ctx.fillStyle = "#1B4F72";
      ctx.beginPath();
      ctx.arc(18, ly, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#4E5D6C";
      ctx.fillText("Target", 27, ly);

      ctx.fillStyle = "#2E6F5E";
      ctx.beginPath();
      ctx.arc(78, ly, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#4E5D6C";
      ctx.fillText("Binder", 87, ly);
    }

    function step(timestamp) {
      if (startTime === null) startTime = timestamp;
      if (dockProgress < 1) {
        dockProgress = Math.min(1, (timestamp - startTime) / 800);
      }

      var dy = targetYaw - yaw;
      var dp = targetPitch - pitch;
      if (Math.abs(dy) > 0.002) yaw += dy * 0.14;
      else yaw = targetYaw;

      if (Math.abs(dp) > 0.002) pitch += dp * 0.14;
      else pitch = targetPitch;

      draw();

      if (
        dockProgress < 1 ||
        Math.abs(targetYaw - yaw) > 0.002 ||
        Math.abs(targetPitch - pitch) > 0.002
      ) {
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
      if (!rect.width || !rect.height) return;
      var nx = (event.clientX - rect.left) / rect.width - 0.5;
      var ny = (event.clientY - rect.top) / rect.height - 0.5;
      targetYaw = baseYaw + nx * 0.72;
      targetPitch = basePitch - ny * 0.48;
      if (prefersReduced) {
        yaw = targetYaw;
        pitch = targetPitch;
        draw();
      } else {
        scheduleFrame();
      }
    });

    canvas.addEventListener("pointerleave", function () {
      targetYaw = baseYaw;
      targetPitch = basePitch;
      if (prefersReduced) {
        yaw = baseYaw;
        pitch = basePitch;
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
      setShowContacts: function (val) {
        showContacts = Boolean(val);
        draw();
      },
      redesign: function () {
        seed = (seed + 6151) >>> 0;
        binder = buildDesignedBinder(seed);
        contacts = computeContacts(target, binder);
        if (!prefersReduced) {
          dockProgress = 0;
          startTime = null;
          scheduleFrame();
        } else {
          draw();
        }
      }
    };
  };
})();
