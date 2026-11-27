import React, { useEffect, useRef } from "react";

export function StarfieldCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const handleMouseMove = (e) => {
      mouse.tx = (e.clientX / width - 0.5) * 28;
      mouse.ty = (e.clientY / height - 0.5) * 28;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", handleResize);

    // 3-layer parallax deep-space stars
    const starCount = Math.min(220, Math.floor((width * height) / 7200));
    const stars = Array.from({ length: starCount }, () => {
      const depth = Math.random(); // 0 = far, 1 = near
      const tintRoll = Math.random();
      let color = "255, 255, 255";
      if (tintRoll < 0.24) color = "0, 229, 255"; // electric cyan
      else if (tintRoll < 0.38) color = "129, 140, 248"; // cosmic indigo

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        depth,
        r: 0.4 + depth * 1.45,
        alpha: 0.22 + depth * 0.65,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.008 + Math.random() * 0.022,
        vx: (Math.random() - 0.5) * (0.04 + depth * 0.08),
        vy: -(0.04 + depth * 0.22),
        color
      };
    });

    // Subtle shooting stars / meteors
    const meteors = [];
    let meteorCooldown = 140;

    const spawnMeteor = () => {
      const startX = Math.random() * width * 0.85 + width * 0.1;
      const startY = Math.random() * height * 0.35;
      const speed = 7 + Math.random() * 5;
      const angle = Math.PI * 0.72 + (Math.random() - 0.5) * 0.18;
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 70 + Math.random() * 75,
        life: 0,
        maxLife: 45 + Math.random() * 25
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse parallax interpolation
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      // Subtle deep-space nebula glow in upper-right & lower-left
      const neb1 = ctx.createRadialGradient(
        width * 0.78 - mouse.x * 1.5,
        height * 0.24 - mouse.y * 1.5,
        20,
        width * 0.78,
        height * 0.24,
        Math.max(width, height) * 0.46
      );
      neb1.addColorStop(0, "rgba(0, 229, 255, 0.065)");
      neb1.addColorStop(0.5, "rgba(99, 102, 241, 0.035)");
      neb1.addColorStop(1, "rgba(4, 6, 10, 0)");
      ctx.fillStyle = neb1;
      ctx.fillRect(0, 0, width, height);

      const neb2 = ctx.createRadialGradient(
        width * 0.18 + mouse.x,
        height * 0.78 + mouse.y,
        10,
        width * 0.18,
        height * 0.78,
        Math.max(width, height) * 0.4
      );
      neb2.addColorStop(0, "rgba(99, 102, 241, 0.05)");
      neb2.addColorStop(1, "rgba(4, 6, 10, 0)");
      ctx.fillStyle = neb2;
      ctx.fillRect(0, 0, width, height);

      // Draw multi-depth stars
      for (const s of stars) {
        s.phase += s.twinkleSpeed;
        s.x += s.vx;
        s.y += s.vy;

        if (s.y < -12) {
          s.y = height + 12;
          s.x = Math.random() * width;
        }
        if (s.x < -12) s.x = width + 12;
        if (s.x > width + 12) s.x = -12;

        const px = s.x - mouse.x * (0.3 + s.depth * 1.35);
        const py = s.y - mouse.y * (0.3 + s.depth * 1.35);
        const twinkle = 0.45 + 0.55 * Math.sin(s.phase);
        const a = s.alpha * twinkle;

        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${a.toFixed(3)})`;
        ctx.fill();

        // Soft halo on bright foreground stars
        if (s.depth > 0.82 && twinkle > 0.78) {
          ctx.beginPath();
          ctx.arc(px, py, s.r * 3.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.color}, ${(a * 0.16).toFixed(3)})`;
          ctx.fill();
        }
      }

      // Shooting stars
      meteorCooldown -= 1;
      if (meteorCooldown <= 0) {
        spawnMeteor();
        meteorCooldown = 190 + Math.random() * 220;
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life += 1;

        const progress = m.life / m.maxLife;
        const opacity = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;
        const norm = Math.hypot(m.vx, m.vy) || 1;
        const tailX = m.x - (m.vx / norm) * m.len;
        const tailY = m.y - (m.vy / norm) * m.len;

        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${(opacity * 0.9).toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(0, 229, 255, ${(opacity * 0.55).toFixed(3)})`);
        grad.addColorStop(1, "rgba(0, 229, 255, 0)");

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        if (m.life >= m.maxLife) {
          meteors.splice(i, 1);
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield-canvas" aria-hidden="true" />;
}

// Icosahedron vertices & faces for real 3D projection
const PHI = (1 + Math.sqrt(5)) / 2;
const RAW_VERTS = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1]
].map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return [x / len, y / len, z / len];
});

const FACES = [
  [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
  [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
  [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
];

const EDGES = (() => {
  const set = new Set();
  const list = [];
  for (const [a, b, c] of FACES) {
    for (const [u, v] of [[a, b], [b, c], [c, a]]) {
      const key = u < v ? `${u}-${v}` : `${v}-${u}`;
      if (!set.has(key)) {
        set.add(key);
        list.push([u, v]);
      }
    }
  }
  return list;
})();

function rotatePoint([x, y, z], ax, ay) {
  const cosY = Math.cos(ay);
  const sinY = Math.sin(ay);
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;
  const cosX = Math.cos(ax);
  const sinX = Math.sin(ax);
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;
  return [x1, y2, z2];
}

export function WireframePolyhedron({ variant = "hero", size = 380, className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    let animId;
    let angleY = 0.4;
    let angleX = 0.35;

    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      angleY += variant === "crystal" ? 0.007 : 0.0038;
      angleX += variant === "crystal" ? 0.0036 : 0.0016;

      const cx = size / 2;
      const cy = size / 2;
      const outerRadius = size * (variant === "crystal" ? 0.41 : 0.43);
      const innerRadius = size * 0.27;

      const project = (pt, rad) => {
        const [rx, ry, rz] = rotatePoint(pt, angleX, angleY);
        const perspective = 3.2 / (3.2 - rz);
        return {
          x: cx + rx * rad * perspective,
          y: cy + ry * rad * perspective,
          z: rz
        };
      };

      const outerPts = RAW_VERTS.map((v) => project(v, outerRadius));

      if (variant === "crystal") {
        // Electric cyan + indigo cosmic glow behind crystal
        const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, size * 0.46);
        grad.addColorStop(0, "rgba(0, 229, 255, 0.26)");
        grad.addColorStop(0.55, "rgba(99, 102, 241, 0.1)");
        grad.addColorStop(1, "rgba(0, 229, 255, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);

        // Shaded inner faceted cyan-indigo crystal
        const innerPts = RAW_VERTS.map((v) => {
          const [rx, ry, rz] = rotatePoint(v, -angleX * 0.85, angleY * 1.15);
          const perspective = 3.2 / (3.2 - rz);
          return {
            x: cx + rx * innerRadius * perspective,
            y: cy + ry * innerRadius * perspective,
            z: rz
          };
        });

        const sortedFaces = FACES.map((f) => {
          const avgZ = (innerPts[f[0]].z + innerPts[f[1]].z + innerPts[f[2]].z) / 3;
          return { f, avgZ };
        }).sort((a, b) => a.avgZ - b.avgZ);

        for (const { f, avgZ } of sortedFaces) {
          const p0 = innerPts[f[0]];
          const p1 = innerPts[f[1]];
          const p2 = innerPts[f[2]];
          const shade = Math.max(0.18, Math.min(0.95, (avgZ + 1.1) / 2));
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.closePath();
          ctx.fillStyle = `rgba(${Math.round(30 + 60 * shade)}, ${Math.round(170 + 75 * shade)}, ${Math.round(230 + 25 * shade)}, ${(0.42 + shade * 0.48).toFixed(2)})`;
          ctx.fill();
          ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      // Outer wireframe edges in electric cyan
      for (const [u, v] of EDGES) {
        const pu = outerPts[u];
        const pv = outerPts[v];
        const depth = (pu.z + pv.z) / 2;
        const alpha =
          variant === "crystal"
            ? 0.25 + ((depth + 1) / 2) * 0.45
            : 0.24 + ((depth + 1) / 2) * 0.42;
        ctx.beginPath();
        ctx.moveTo(pu.x, pu.y);
        ctx.lineTo(pv.x, pv.y);
        ctx.strokeStyle = `rgba(0, 229, 255, ${alpha.toFixed(3)})`;
        ctx.lineWidth = variant === "crystal" ? 1.05 : 1.15;
        ctx.stroke();
      }

      // Glowing vertices
      for (const p of outerPts) {
        const a = 0.22 + ((p.z + 1) / 2) * 0.55;
        ctx.beginPath();
        ctx.arc(p.x, p.y, variant === "crystal" ? 2 : 1.7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 229, 255, ${a.toFixed(3)})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, [variant, size]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  );
}
