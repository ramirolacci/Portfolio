import React, { useEffect, useRef } from 'react';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface ScatterData {
  offset: Vec3;
  phase: number;
  speed: number;
}

interface ProjectedVertex {
  x: number;
  y: number;
  depth: number;
  visible: boolean;
}

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

// Deterministic hash for clean, non-jittery 3D constellation scatter
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * Generates a subdivided geodesic icosphere (pure triangles, deduplicated edges).
 * subdivisions = 2 -> 162 vertices, 320 triangles, 480 unique edges.
 */
function createGeodesicSphere(subdivisions: number): {
  vertices: Vec3[];
  edges: [number, number][];
  scatters: ScatterData[];
} {
  const t = (1 + Math.sqrt(5)) / 2;

  const vertices: Vec3[] = [
    { x: -1, y: t, z: 0 },
    { x: 1, y: t, z: 0 },
    { x: -1, y: -t, z: 0 },
    { x: 1, y: -t, z: 0 },
    { x: 0, y: -1, z: t },
    { x: 0, y: 1, z: t },
    { x: 0, y: -1, z: -t },
    { x: 0, y: 1, z: -t },
    { x: t, y: 0, z: -1 },
    { x: t, y: 0, z: 1 },
    { x: -t, y: 0, z: -1 },
    { x: -t, y: 0, z: 1 },
  ].map(normalize);

  let faces: [number, number, number][] = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];

  const midpointCache = new Map<string, number>();

  const getMidpoint = (i1: number, i2: number): number => {
    const key = i1 < i2 ? `${i1}_${i2}` : `${i2}_${i1}`;
    const cached = midpointCache.get(key);
    if (cached !== undefined) return cached;

    const v1 = vertices[i1];
    const v2 = vertices[i2];
    const mid = normalize({
      x: (v1.x + v2.x) * 0.5,
      y: (v1.y + v2.y) * 0.5,
      z: (v1.z + v2.z) * 0.5,
    });

    const idx = vertices.length;
    vertices.push(mid);
    midpointCache.set(key, idx);
    return idx;
  };

  for (let s = 0; s < subdivisions; s++) {
    const nextFaces: [number, number, number][] = [];
    for (const [a, b, c] of faces) {
      const ab = getMidpoint(a, b);
      const bc = getMidpoint(b, c);
      const ca = getMidpoint(c, a);
      nextFaces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
    }
    faces = nextFaces;
  }

  const edgeSet = new Set<string>();
  const edges: [number, number][] = [];

  const addEdge = (a: number, b: number) => {
    const key = a < b ? `${a}_${b}` : `${b}_${a}`;
    if (!edgeSet.has(key)) {
      edgeSet.add(key);
      edges.push(a < b ? [a, b] : [b, a]);
    }
  };

  for (const [a, b, c] of faces) {
    addEdge(a, b);
    addEdge(b, c);
    addEdge(c, a);
  }

  // Deterministic 3D scatter cloud for the Hero opening state
  const scatters: ScatterData[] = vertices.map((v, idx) => {
    const radialBoost = 1.35 + seededRandom(idx * 3.1 + 1) * 1.45;
    const jitterX = (seededRandom(idx * 5.7 + 2) - 0.5) * 1.4;
    const jitterY = (seededRandom(idx * 7.3 + 3) - 0.5) * 1.1;
    const jitterZ = (seededRandom(idx * 11.1 + 4) - 0.5) * 1.4;
    return {
      offset: {
        x: v.x * radialBoost + jitterX,
        y: v.y * radialBoost + jitterY,
        z: v.z * radialBoost + jitterZ,
      },
      phase: seededRandom(idx * 13.7 + 5) * Math.PI * 2,
      speed: 0.35 + seededRandom(idx * 17.3 + 6) * 0.45,
    };
  });

  return { vertices, edges, scatters };
}

function rotate3D(p: Vec3, rx: number, ry: number, rz: number): Vec3 {
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y1 = p.y * cosX - p.z * sinX;
  const z1 = p.y * sinX + p.z * cosX;

  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x2 = p.x * cosY + z1 * sinY;
  const z2 = -p.x * sinY + z1 * cosY;

  const cosZ = Math.cos(rz);
  const sinZ = Math.sin(rz);
  return {
    x: x2 * cosZ - y1 * sinZ,
    y: x2 * sinZ + y1 * cosZ,
    z: z2,
  };
}

interface TechVertexSpec {
  iconClass: string;
  fallback: string;
}

interface ResolvedGlyph {
  char: string;
  fontFamily: string;
  isIcon: boolean;
}

// Curated real tech logos from the portfolio stack
const TECH_LOGOS: TechVertexSpec[] = [
  { iconClass: 'bxl-react', fallback: 'REACT' },
  { iconClass: 'bxl-typescript', fallback: 'TS' },
  { iconClass: 'bxl-javascript', fallback: 'JS' },
  { iconClass: 'bxl-nodejs', fallback: 'NODE' },
  { iconClass: 'bxl-tailwind-css', fallback: 'TW' },
  { iconClass: 'bxl-python', fallback: 'PY' },
  { iconClass: 'bxl-html5', fallback: 'HTML' },
  { iconClass: 'bxl-css3', fallback: 'CSS' },
  { iconClass: 'bxl-git', fallback: 'GIT' },
  { iconClass: 'bxl-github', fallback: 'GH' },
  { iconClass: 'bxl-visual-studio', fallback: 'VS' },
  { iconClass: 'bxl-php', fallback: 'PHP' },
  { iconClass: 'bxl-postgresql', fallback: 'SQL' },
  { iconClass: 'bxl-bootstrap', fallback: 'BS' },
  { iconClass: 'bx-cube', fallback: '3D' },
  { iconClass: 'bx-cloud', fallback: 'DB' },
];

const GEODESIC = createGeodesicSphere(2);

// Evenly distribute the 16 tech logos across the 162 geodesic vertices
const VERTEX_TECHS = new Map<number, TechVertexSpec>();
TECH_LOGOS.forEach((spec, idx) => {
  const vertexIdx = Math.floor((idx * GEODESIC.vertices.length) / TECH_LOGOS.length);
  VERTEX_TECHS.set(vertexIdx, spec);
});

function probeBoxiconGlyphs(specs: TechVertexSpec[]): Map<string, ResolvedGlyph> {
  const result = new Map<string, ResolvedGlyph>();
  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.opacity = '0';
  container.style.pointerEvents = 'none';
  container.style.left = '-9999px';
  document.body.appendChild(container);

  for (const spec of specs) {
    const el = document.createElement('i');
    el.className = `bx ${spec.iconClass}`;
    container.appendChild(el);

    const style = window.getComputedStyle(el);
    const beforeStyle = window.getComputedStyle(el, '::before');
    const rawContent = beforeStyle.content;
    const cleaned = rawContent && rawContent !== 'none' && rawContent !== 'normal'
      ? rawContent.replace(/^["']|["']$/g, '')
      : '';

    if (cleaned && style.fontFamily.toLowerCase().includes('boxicons')) {
      result.set(spec.iconClass, {
        char: cleaned,
        fontFamily: style.fontFamily,
        isIcon: true,
      });
    } else {
      result.set(spec.iconClass, {
        char: spec.fallback,
        fontFamily: '"JetBrains Mono", monospace',
        isIcon: false,
      });
    }
  }

  document.body.removeChild(container);
  return result;
}

export const AmbientBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let targetScroll = 0;
    let currentScroll = 0;
    let targetScrollY = 0;
    let currentScrollY = 0;
    let heroScrollSpan = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const measureHero = () => {
      const homeEl = document.getElementById('home');
      heroScrollSpan = homeEl ? Math.max(0, homeEl.offsetHeight - window.innerHeight) : 0;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      measureHero();
    };

    const onScroll = () => {
      targetScrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = clamp01(window.scrollY / maxScroll);
    };

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    resize();
    onScroll();

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let rafId = 0;
    const startTime = performance.now();

    const projected: ProjectedVertex[] = GEODESIC.vertices.map(() => ({
      x: 0,
      y: 0,
      depth: 0,
      visible: true,
    }));

    // Resolve actual Boxicons brand glyphs once fonts are ready (zero DOM reads in RAF)
    let resolvedGlyphs = probeBoxiconGlyphs(TECH_LOGOS);
    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          resolvedGlyphs = probeBoxiconGlyphs(TECH_LOGOS);
        }
      });
    }

    const drawFrame = (now: number) => {
      const t = prefersReduced ? 0 : (now - startTime) * 0.001;

      currentScroll += (targetScroll - currentScroll) * 0.085;
      currentScrollY += (targetScrollY - currentScrollY) * 0.085;
      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      const s = currentScroll;
      const minDim = Math.min(width, height);

      // Assembly choreography begins right as the Hero portrait dissolves into view:
      // - During Hero portrait zoom (Desktop & Mobile): logos & dots remain floating ready behind it
      // - As portrait fades out into Skills: logos visibly shrink into dots, converge & form the 3D sphere
      const assemblyStart = heroScrollSpan > 100 ? heroScrollSpan * 0.85 : 24;
      const assemblyRange = width <= 991 ? Math.max(height * 0.65, 380) : Math.max(height * 0.85, 520);
      const assemblyT = clamp01((currentScrollY - assemblyStart) / assemblyRange);

      const assemble = prefersReduced ? 1 : smoothstep(0.05, 0.92, assemblyT);
      const scatterFactor = 1 - assemble;
      const edgeReveal = prefersReduced ? 1 : smoothstep(0.32, 1.0, assemblyT);
      const labelPresence = prefersReduced ? 0 : 1 - smoothstep(0.0, 0.58, assemblyT);

      // Thunder Grey dark editorial base
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.2,
        minDim * 0.05,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.85
      );
      bgGrad.addColorStop(0, '#282b30');
      bgGrad.addColorStop(0.55, '#232529');
      bgGrad.addColorStop(1, '#1a1c20');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle, restrained growth Hero -> Footer (1.0x -> 1.48x)
      const growthScale = 1 + Math.pow(s, 1.05) * 0.48;
      const baseRadius = minDim * (width <= 768 ? 0.30 : 0.33);
      const radius = baseRadius * growthScale;

      const startX = width <= 991 ? width * 0.5 : width * 0.66;
      const cx = startX + (width * 0.5 - startX) * Math.min(1, s * 1.15) + currentMouseX * 22;
      const cy = height * 0.5 + (s - 0.5) * 20 + currentMouseY * 18;

      // Subtle atmospheric aura intensifies softly as the sphere forms
      const auraStrength = 0.4 + assemble * 0.6;
      const aura = ctx.createRadialGradient(cx, cy, radius * 0.12, cx, cy, radius * 1.38);
      aura.addColorStop(0, `rgba(0, 225, 240, ${(0.055 * auraStrength).toFixed(4)})`);
      aura.addColorStop(0.55, `rgba(197, 201, 206, ${(0.028 * auraStrength).toFixed(4)})`);
      aura.addColorStop(1, 'rgba(35, 37, 41, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      const rotY = t * 0.12 + s * Math.PI * 1.2 + currentMouseX * 0.38;
      const rotX = 0.25 + s * 0.55 - currentMouseY * 0.3;
      const rotZ = s * 0.18;

      const fov = minDim * 1.65;
      const camZ = baseRadius * 3.85;

      // Project all 162 vertices: lerp between floating constellation & geodesic sphere
      for (let i = 0; i < GEODESIC.vertices.length; i++) {
        const v = GEODESIC.vertices[i];
        const sc = GEODESIC.scatters[i];

        const breathe =
          1 + 0.022 * Math.sin(v.x * 3.2 + t * 0.65 + s * 2.0) * Math.cos(v.y * 3.0 - t * 0.45);

        // Gentle ambient drift while dispersed in the Hero
        const driftX = Math.sin(t * sc.speed + sc.phase) * 0.08 * scatterFactor;
        const driftY = Math.cos(t * sc.speed * 0.85 + sc.phase) * 0.08 * scatterFactor;
        const driftZ = Math.sin(t * sc.speed * 0.65 - sc.phase) * 0.08 * scatterFactor;

        const targetX = v.x * breathe;
        const targetY = v.y * breathe;
        const targetZ = v.z * breathe;

        const posX = (targetX * assemble + (sc.offset.x + driftX) * scatterFactor) * radius;
        const posY = (targetY * assemble + (sc.offset.y + driftY) * scatterFactor) * radius;
        const posZ = (targetZ * assemble + (sc.offset.z + driftZ) * scatterFactor) * radius;

        const rot = rotate3D({ x: posX, y: posY, z: posZ }, rotX, rotY, rotZ);
        const zDist = camZ - rot.z;

        if (zDist <= 30) {
          projected[i].visible = false;
          continue;
        }

        const persp = fov / zDist;
        projected[i].x = cx + rot.x * persp;
        projected[i].y = cy + rot.y * persp;
        projected[i].depth = clamp01((rot.z / (radius * (1 + scatterFactor * 0.6)) + 1) * 0.5);
        projected[i].visible = true;
      }

      // 1. Draw triangle edges only as the sphere assembles (invisible at Hero top)
      if (edgeReveal > 0.005) {
        for (let i = 0; i < GEODESIC.edges.length; i++) {
          const [aIdx, bIdx] = GEODESIC.edges[i];
          const a = projected[aIdx];
          const b = projected[bIdx];
          if (!a.visible || !b.visible) continue;

          const d = (a.depth + b.depth) * 0.5;
          const alpha = (0.045 + Math.pow(d, 1.8) * 0.26) * edgeReveal;

          const aquaMix = Math.max(0, (d - 0.6) / 0.4);
          const r = Math.round(197 * (1 - aquaMix * 0.85));
          const g = Math.round(201 + (225 - 201) * aquaMix);
          const bl = Math.round(206 + (240 - 206) * aquaMix);

          ctx.strokeStyle = `rgba(${r}, ${g}, ${bl}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.5 + d * 0.55;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // 2. Draw all 162 vertices: real monochrome tech logos in Hero morphing into triangle corners
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        if (!pt.visible) continue;

        const d = pt.depth;
        const isFront = d > 0.5;
        const techSpec = VERTEX_TECHS.get(i);
        const showLogo = Boolean(techSpec && labelPresence > 0.02);

        // Logo vertices bloom from tiny anchor dot -> full glowing vertex dot as logo shrinks away
        const dotMorph = techSpec ? 1 - labelPresence * 0.78 : 1;
        const dotRadius =
          (0.85 + Math.pow(d, 1.45) * 1.5) * (1 + scatterFactor * 0.15) * dotMorph;
        const dotAlpha = (0.16 + Math.pow(d, 1.65) * 0.72) * (techSpec ? 1 - labelPresence * 0.72 : 1);

        if (dotAlpha > 0.02 && dotRadius > 0.25) {
          if (isFront) {
            const aquaMix = (d - 0.5) / 0.5;
            const r = Math.round(197 * (1 - aquaMix));
            const g = Math.round(201 + (225 - 201) * aquaMix);
            const bl = Math.round(206 + (240 - 206) * aquaMix);
            ctx.fillStyle = `rgba(${r}, ${g}, ${bl}, ${dotAlpha.toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(197, 201, 206, ${(dotAlpha * 0.68).toFixed(3)})`;
          }

          ctx.beginPath();
          ctx.arc(pt.x, pt.y, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        // Monochrome editorial tech logos floating in Hero, morphing cleanly into vertex dots on scroll
        if (showLogo && techSpec) {
          const glyph = resolvedGlyphs.get(techSpec.iconClass);
          if (glyph) {
            const scale = 0.4 + labelPresence * 0.6;
            const fontSize = glyph.isIcon
              ? (13.5 + d * 8.5) * scale
              : (8.8 + d * 3.4) * scale;
            const logoAlpha = (0.18 + Math.pow(d, 1.35) * 0.56) * labelPresence;

            ctx.font = `${glyph.isIcon ? '400' : '500'} ${fontSize.toFixed(1)}px ${glyph.fontFamily}`;
            if (isFront) {
              const aquaMix = (d - 0.5) / 0.5;
              const r = Math.round(197 * (1 - aquaMix));
              const g = Math.round(201 + (225 - 201) * aquaMix);
              const bl = Math.round(206 + (240 - 206) * aquaMix);
              ctx.fillStyle = `rgba(${r}, ${g}, ${bl}, ${logoAlpha.toFixed(3)})`;
            } else {
              ctx.fillStyle = `rgba(197, 201, 206, ${(logoAlpha * 0.72).toFixed(3)})`;
            }

            ctx.fillText(glyph.char, pt.x, pt.y);
          }
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <div className="ambient-bg" aria-hidden="true">
      <canvas ref={canvasRef} className="ambient-canvas" />
      <div className="ambient-vignette" />
    </div>
  );
};
