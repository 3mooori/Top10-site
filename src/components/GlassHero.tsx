"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/lib/lang";
import { content, type Lang } from "@/lib/content";
import { site } from "@/lib/site";
import Hero from "./Hero"; // static fallback: phones, reduced motion, no WebGL

type V = [number, number];
type Kind = "c" | "t" | "b" | "j";
type Pt = { x: number; y: number; kind: Kind; ps: number; pj: number; a: number; b: number };

const pt = (x: number, y: number, kind: Kind): Pt => ({
  x, y, kind, ps: 10 + Math.random() * 10, pj: 10 + Math.random() * 10, a: Math.random() * 6.283, b: Math.random() * 6.283,
});
// 0 TL, 1 TR, 2 BR, 3 BL, 4 tAB, 5 tBC, 6 tCE, 7 bAD, 8 bDE, 9 J0, 10 J1, 11 J2
const makePts = () => [
  pt(0, 0, "c"), pt(1, 0, "c"), pt(1, 1, "c"), pt(0, 1, "c"),
  pt(0.22, 0, "t"), pt(0.515, 0, "t"), pt(0.84, 0, "t"), pt(0.34, 1, "b"), pt(0.865, 1, "b"),
  pt(0.385, 0.72, "j"), pt(0.48, 0.62, "j"), pt(0.716, 0.49, "j"),
];
const CELLS = [[0, 4, 9, 7, 3], [4, 5, 10, 9], [5, 6, 11, 10], [9, 10, 11, 8, 7], [6, 1, 2, 8, 11]];

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const easeInCubic = (x: number) => x * x * x;
const easeOutBack = (x: number) => 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2;

const area = (p: V[]) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + (a[0] * b[1] - b[0] * a[1]); }, 0) / 2;
const edgeNormal = (a: V, b: V, s: number): V => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
  return [(-dy / l) * s, (dx / l) * s];
};
const inset = (poly: V[], d: number): V[] => {
  const n = poly.length, s = area(poly) > 0 ? 1 : -1;
  return poly.map((p, i) => {
    const n1 = edgeNormal(poly[(i + n - 1) % n], p, s), n2 = edgeNormal(p, poly[(i + 1) % n], s);
    const k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
    return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k] as V;
  });
};

async function start(
  host: HTMLDivElement, getLang: () => Lang, push: (h: string) => void, redraw: { current: (() => void) | null },
  dom: { panel: HTMLDivElement; cta: HTMLAnchorElement }, shatterRef: { current: (() => void) | null },
) {
  const THREE = await import("three");
  const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");

  const rounded = (poly: V[], r: number) => {
    const sh = new THREE.Shape(), n = poly.length;
    poly.forEach((p, i) => {
      const a = poly[(i + n - 1) % n], b = poly[(i + 1) % n];
      const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
      const ra = Math.min(r, la / 2), rb = Math.min(r, lb / 2);
      const p1 = [p[0] + ((a[0] - p[0]) / la) * ra, p[1] + ((a[1] - p[1]) / la) * ra];
      const p2 = [p[0] + ((b[0] - p[0]) / lb) * rb, p[1] + ((b[1] - p[1]) / lb) * rb];
      if (i === 0) sh.moveTo(p1[0], p1[1]); else sh.lineTo(p1[0], p1[1]);
      sh.quadraticCurveTo(p[0], p[1], p2[0], p2[1]);
    });
    sh.closePath();
    return sh;
  };

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050507);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new THREE.DirectionalLight(0xdfe8ff, 1.4);
  key.position.set(-500, 600, 700);
  scene.add(key);
  const camera = new THREE.PerspectiveCamera(30, 1, 10, 8000);
  const group = new THREE.Group();
  scene.add(group);

  // Page image: all text is drawn once on a canvas and sliced onto the shards
  const cv = document.createElement("canvas");
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  let W = 0, H = 0, pw = 0, ph = 0, S = 1;
  let pill = { x: 0, y: 0, w: 0, h: 0 };

  const drawPage = () => {
    const t = content[getLang()].hero;
    const d = Math.max(1.5, Math.min(devicePixelRatio, 2));
    cv.width = Math.round(pw * d); cv.height = Math.round(ph * d);
    const c = cv.getContext("2d")!;
    c.setTransform(d, 0, 0, d, 0, 0);
    c.clearRect(0, 0, pw, ph);
    const ff = getComputedStyle(document.body).fontFamily;
    const u = Math.max(Math.min(S, ph / 760), 0.55), x0 = pw * 0.045; // fits short windows too
    c.textBaseline = "alphabetic";
    const ls = (v: number) => { (c as unknown as { letterSpacing: string }).letterSpacing = `${v}px`; };

    c.font = `500 ${12 * u}px ${ff}`; ls(0.2 * 12 * u);
    c.fillStyle = "rgba(255,255,255,.38)";
    c.fillText(t.label.toUpperCase(), x0, ph * 0.135);

    const size = Math.min(pw * 0.078, ph * 0.16), y0 = ph * 0.2;
    c.font = `500 ${size}px ${ff}`; ls(-0.045 * size);
    const g = c.createLinearGradient(0, y0, 0, y0 + size * 3);
    g.addColorStop(0, "#dcdce0"); g.addColorStop(1, "#bdbdc3");
    c.fillStyle = g;
    t.lines.forEach((l, i) => c.fillText(l, x0, y0 + size * 0.87 + i * size * 0.97));

    ls(0); c.font = `400 ${18 * u}px ${ff}`;
    c.fillStyle = "rgba(255,255,255,.55)";
    const words = t.sub.split(" "); let line = "", ly = y0 + size * 3 * 0.97 + 34 * u, rows = 0;
    words.forEach((w) => {
      const test = line ? `${line} ${w}` : w;
      if (c.measureText(test).width > pw * 0.34 && line) { c.fillText(line, x0, ly + rows++ * 27 * u); line = w; } else line = test;
    });
    c.fillText(line, x0, ly + rows++ * 27 * u);

    c.font = `600 ${15 * u}px ${ff}`;
    const tw = c.measureText(t.cta).width;
    pill = { x: x0, y: ly + rows * 27 * u + 8 * u, w: tw + 40 * u, h: 44 * u };
    // The button itself is a real HTML link layered on the glass (see GlassScene)
    const { panel, cta } = dom;
    panel.style.width = `${pw}px`; panel.style.height = `${ph}px`;
    panel.style.marginLeft = `${-pw / 2}px`; panel.style.marginTop = `${-ph / 2}px`;
    Object.assign(cta.style, { left: `${pill.x}px`, top: `${pill.y}px`, width: `${pill.w}px`, height: `${pill.h}px`, fontSize: `${15 * u}px`, borderRadius: `${6 * u}px` });

    c.font = `400 ${11 * u}px ${ff}`; c.fillStyle = "rgba(255,255,255,.34)";
    c.fillText(`© ${site.brand}`, x0, ph - 26 * u);
    c.textAlign = "right"; c.fillText(t.proof, pw - x0, ph - 26 * u); c.textAlign = "left";
    tex.needsUpdate = true;
  };
  redraw.current = drawPage;

  // Glass material with a soft lavender glow around the pointer
  const U = { uMouse: { value: new THREE.Vector3() }, uGlow: { value: 0 }, uS: { value: 1 } };
  const makeMat = () => {
    const m = new THREE.MeshPhysicalMaterial({
      color: 0x17171b, roughness: 0.36, clearcoat: 0.7, clearcoatRoughness: 0.12, specularIntensity: 0.7,
      iridescence: 0.55, iridescenceIOR: 1.3, envMap: env, envMapIntensity: 0.42,
    });
    // Newer three.js versions use a minimum and a maximum instead of a range
    Object.assign(m, { iridescenceThicknessMinimum: 250, iridescenceThicknessMaximum: 650 });
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U);
      sh.vertexShader = sh.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vWP;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;");
      sh.fragmentShader = sh.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vWP;\nuniform vec3 uMouse;\nuniform float uGlow;\nuniform float uS;")
        .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\nfloat gd=distance(vWP.xy,uMouse.xy)/(300.*uS);\ntotalEmissiveRadiance+=vec3(.42,.37,.62)*.16*exp(-1.6*gd*gd)*uGlow;");
    };
    return m;
  };
  const textMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false });

  const pts = makePts();
  type Piece = {
    mesh: InstanceType<typeof THREE.Mesh>; text: InstanceType<typeof THREE.Mesh>; mat: InstanceType<typeof THREE.MeshPhysicalMaterial>;
    c: V; hx: number; hy: number; z: number; vz: number; rx: number; vrx: number; ry: number; vry: number; hv: number; r: number[];
  };
  const pieces: Piece[] = CELLS.map(() => {
    const mat = makeMat();
    const mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat);
    const text = new THREE.Mesh(new THREE.BufferGeometry(), textMat);
    mesh.add(text); group.add(mesh);
    return { mesh, text, mat, c: [0, 0], hx: 1, hy: 1, z: 0, vz: 0, rx: 0, vrx: 0, ry: 0, vry: 0, hv: 0, r: Array.from({ length: 6 }, Math.random) };
  });

  const ptr = { in: false, x: 0, y: 0 };
  const pn = { x: 0.5, y: 0.5 };
  let tiltX = 0, tiltY = 0, glow = 0, t = 0, acc = 1, hoverIdx = -1;
  let mode: "intro" | "idle" | "out" = "intro", modeStart = performance.now() / 1000, pushTimer = 0;

  const rebuild = () => {
    const cur: V[] = pts.map((p) => {
      let x = p.x, y = p.y;
      if (p.kind !== "c") {
        x += 0.03 * Math.sin((t * 6.283) / p.ps + p.a);
        if (p.kind === "j") y += 0.05 * Math.sin((t * 6.283) / p.pj + p.b);
        if (ptr.in) {
          const dx = x - pn.x, dy = y - pn.y, d = Math.hypot(dx, dy);
          if (d < 0.6 && d > 1e-4) { const f = (1 - d / 0.6) * 0.05; x += (dx / d) * f; if (p.kind === "j") y += (dy / d) * f; }
        }
      }
      return [x * pw - pw / 2, ph / 2 - y * ph];
    });
    CELLS.forEach((cell, i) => {
      const poly = cell.map((k) => cur[k]);
      const c: V = [poly.reduce((s, p) => s + p[0], 0) / poly.length, poly.reduce((s, p) => s + p[1], 0) / poly.length];
      const rel = poly.map((p) => [p[0] - c[0], p[1] - c[1]] as V);
      const shape = rounded(inset(rel, 7 * S + 2.6 * S), 20 * S);
      const pc = pieces[i];
      pc.mesh.geometry.dispose(); pc.text.geometry.dispose();
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 13 * S, bevelEnabled: true, bevelThickness: 2.6 * S, bevelSize: 2.6 * S, bevelSegments: 3, curveSegments: 6 });
      geo.translate(0, 0, -6.5 * S);
      pc.mesh.geometry = geo;
      const tg = new THREE.ShapeGeometry(shape, 6), pos = tg.attributes.position, uv = tg.attributes.uv;
      for (let k = 0; k < pos.count; k++) uv.setXY(k, (pos.getX(k) + c[0] + pw / 2) / pw, (pos.getY(k) + c[1] + ph / 2) / ph);
      pc.text.geometry = tg; pc.text.position.z = 9.1 * S + 0.6;
      pc.c = c; pc.hx = Math.max(...rel.map((p) => Math.abs(p[0]))); pc.hy = Math.max(...rel.map((p) => Math.abs(p[1])));
    });
  };

  const layout = () => {
    W = host.clientWidth; H = host.clientHeight;
    renderer.setSize(W, H);
    camera.aspect = W / H;
    camera.position.set(0, 0, H / 2 / Math.tan((15 * Math.PI) / 180));
    camera.updateProjectionMatrix();
    pw = W * 0.89; ph = H * 0.83; S = pw / 1730; U.uS.value = S;
    drawPage(); rebuild();
  };
  const ro = new ResizeObserver(layout); ro.observe(host);

  const onMove = (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    ptr.in = true; ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top;
  };
  const onLeave = () => { ptr.in = false; };
  const shatter = () => {
    if (mode === "out") return;
    mode = "out"; modeStart = performance.now() / 1000;
    pushTimer = window.setTimeout(() => push("/top-10"), 820);
  };
  shatterRef.current = shatter;
  const area = host.parentElement!; // listen on the whole hero so the button does not block the tilt
  area.addEventListener("pointermove", onMove);
  area.addEventListener("pointerleave", onLeave);

  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let last = performance.now(), raf = 0;
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
    const k = 1 - Math.exp(-dt / 0.3);

    const nx = ptr.in ? (ptr.x / W) * 2 - 1 : 0, ny = ptr.in ? (ptr.y / H) * 2 - 1 : 0;
    tiltY += ((nx * 7 - 1.2) * (Math.PI / 180) - tiltY) * k;
    tiltX += ((ny * 5.5 + 0.8) * (Math.PI / 180) - tiltX) * k;
    group.rotation.set(tiltX, tiltY, 0);
    glow += ((ptr.in ? 1 : 0) - glow) * k; U.uGlow.value = glow;
    U.uMouse.value.set(ptr.x - W / 2, H / 2 - ptr.y, 0);
    pn.x += ((ptr.x - (W - pw) / 2) / pw - pn.x) * 0.2; pn.y += ((ptr.y - (H - ph) / 2) / ph - pn.y) * 0.2;

    acc += dt; if (acc > 1 / 45) { acc = 0; rebuild(); }

    // Which shard is under the pointer
    hoverIdx = -1;
    if (ptr.in && mode === "idle") {
      ndc.set(nx, -ny); ray.setFromCamera(ndc, camera);
      const hit = ray.intersectObjects(pieces.map((p) => p.mesh), false)[0];
      if (hit) hoverIdx = pieces.findIndex((p) => p.mesh === hit.object);
    }
    // The HTML button tilts together with the glass and hides while the shards fly
    dom.panel.style.transform = `perspective(${camera.position.z}px) rotateX(${-tiltX}rad) rotateY(${tiltY}rad)`;
    dom.cta.style.opacity = mode === "idle" ? "1" : "0";

    const el = now / 1000 - modeStart;
    const lx = ptr.x - W / 2, ly = H / 2 - ptr.y;
    pieces.forEach((p, i) => {
      const hov = hoverIdx === i;
      const tz = hov ? 50 * S : 0;
      const tRy = hov ? clamp((lx - p.c[0]) / p.hx, -1, 1) * 0.24 : 0;
      const tRx = hov ? -clamp((ly - p.c[1]) / p.hy, -1, 1) * 0.24 : 0;
      p.vz += (-170 * (p.z - tz) - 19 * p.vz) * dt; p.z += p.vz * dt;
      p.vry += (-170 * (p.ry - tRy) - 19 * p.vry) * dt; p.ry += p.vry * dt;
      p.vrx += (-170 * (p.rx - tRx) - 19 * p.vrx) * dt; p.rx += p.vrx * dt;
      p.hv += ((hov ? 1 : 0) - p.hv) * (1 - Math.exp(-dt / 0.12));
      p.mat.iridescence = 0.55 + 0.45 * p.hv; p.mat.envMapIntensity = 0.42 * (1 + 0.9 * p.hv);

      const local = clamp((el - i * 0.04) / 0.72, 0, 1);
      const f = mode === "intro" ? 1 - easeOutBack(local) : mode === "out" ? easeInCubic(local) : 0;
      const ox = p.c[0] / (pw / 2), oy = p.c[1] / (ph / 2);
      const far = [ox * pw * 0.9 + (p.r[0] - 0.5) * 200 * S, -(500 * S + p.r[1] * 300 * S) + oy * ph * 0.3, (420 + p.r[2] * 380) * S,
        (2 + p.r[3] * 1.6) * (p.r[0] < 0.5 ? -1 : 1), (2 + p.r[4] * 1.6) * (p.r[1] < 0.5 ? -1 : 1), (2 + p.r[5] * 1.6) * (p.r[2] < 0.5 ? -1 : 1)];
      p.mesh.position.set(p.c[0] + far[0] * f, p.c[1] + far[1] * f, p.z + far[2] * f);
      p.mesh.rotation.set(p.rx + far[3] * f, p.ry + far[4] * f, far[5] * f);
    });
    if (mode === "intro" && el > 0.72 + 0.04 * pieces.length) mode = "idle";
    renderer.render(scene, camera);
  };
  layout();
  document.fonts.ready.then(drawPage);
  raf = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(raf); clearTimeout(pushTimer); ro.disconnect(); if (redraw.current === drawPage) redraw.current = null;
    area.removeEventListener("pointermove", onMove); area.removeEventListener("pointerleave", onLeave); if (shatterRef.current === shatter) shatterRef.current = null;
    pieces.forEach((p) => { p.mesh.geometry.dispose(); p.text.geometry.dispose(); p.mat.dispose(); });
    textMat.dispose(); tex.dispose(); env.dispose(); pmrem.dispose(); renderer.dispose();
    renderer.domElement.remove();
  };
}

function GlassScene() {
  const host = useRef<HTMLDivElement>(null);
  const redraw = useRef<(() => void) | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const cta = useRef<HTMLAnchorElement>(null);
  const shatterRef = useRef<(() => void) | null>(null);
  const { lang } = useLang();
  const langRef = useRef<Lang>(lang);
  const router = useRouter();
  const t = content[lang].hero;

  useEffect(() => { langRef.current = lang; redraw.current?.(); }, [lang]);
  useEffect(() => {
    let dead = false, stop = () => {};
    start(host.current!, () => langRef.current, (h) => router.push(h), redraw, { panel: panel.current!, cta: cta.current! }, shatterRef).then((s) => { if (dead) s(); else stop = s; });
    return () => { dead = true; stop(); };
  }, [router]);

  return (
    <section className="relative h-dvh overflow-hidden bg-[#050507]">
      <div ref={host} aria-hidden className="absolute inset-0" />
      {/* Real text for screen readers, search engines and keyboard users */}
      <h1 className="sr-only">{t.lines.join(" ")}</h1>
      <p className="sr-only">{t.sub}</p>
      <div ref={panel} className="pointer-events-none absolute left-1/2 top-1/2 z-10">
        <Link
          ref={cta}
          href="/top-10"
          onClick={(e) => {
            e.preventDefault();
            if (shatterRef.current) shatterRef.current(); else router.push("/top-10");
          }}
          className="button-md pointer-events-auto absolute flex items-center justify-center bg-[#e8e8ec] text-[#0a0a0c] opacity-0 transition-[opacity,background-color] duration-300 hover:bg-[#36d67e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {t.cta}
        </Link>
      </div>
    </section>
  );
}

export default function GlassHero() {
  const [mode, setMode] = useState<"pending" | "webgl" | "static">("pending");
  useEffect(() => {
    let gl = false;
    try { gl = !!document.createElement("canvas").getContext("webgl2"); } catch {}
    const ok = gl && window.innerWidth >= 768 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMode(ok ? "webgl" : "static");
  }, []);
  if (mode === "static") return <Hero />;
  if (mode === "pending") return <section className="h-dvh bg-[#050507]" />;
  return <GlassScene />;
}