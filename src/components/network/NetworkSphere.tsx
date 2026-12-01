'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/cn';

/**
 * The Network as a living sphere: thousands of small dots on a slowly turning, breathing
 * surface, with the five audience hubs as gold nodes and pulses travelling between them.
 * Canvas 2D, no dependencies. Pointer hover tilts the sphere and lifts the dots under it;
 * a drag spins it. Draws one still frame for visitors who ask for less motion, and stops
 * while off-screen or in a background tab. The labels are real text for screen readers.
 */

// Brand colours (globals.css): gold #D1B679, gold-bright #E6CF9C, gold-deep #A88F55, ivory #EDE6D3.
const GOLD_DEEP = [168, 143, 85];
const GOLD_BRIGHT = [230, 207, 156];
const IVORY = [237, 230, 211];

// Hub positions on the sphere (latitude, longitude in degrees), in the order of the labels.
const HUBS: [number, number][] = [
  [50, 15],
  [12, 95],
  [-40, 160],
  [-10, 235],
  [30, 305],
];
// Hub pairs joined by an arc: the ring, then the star across it.
const ARCS: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 0],
  [0, 2], [1, 3], [2, 4], [3, 0], [4, 1],
];
const ARC_STEPS = 32;
const BUCKETS = 10;
const BASE_PITCH = 0.3;
const AUTO_SPIN = 0.09; // radians per second

// A pulse runs along a hub-to-hub arc, or along a spoke from a member into its hub.
type Pulse = { kind: 'arc' | 'spoke'; arc: number; t: number; speed: number; forward: boolean };
const LINE_BUCKETS = 7;
const NEIGHBOURS = 3;
const SPOKES_PER_HUB = 6;

function wave(x: number, y: number, z: number, t: number) {
  return (
    0.07 * Math.sin(2.6 * x + 1.7 * y + t * 0.8) +
    0.055 * Math.sin(2.1 * y - 2.7 * z + t * 0.6 + 1.3) +
    0.035 * Math.sin(4.2 * z + 2.1 * x - t * 1.0) +
    0.016 * Math.sin(8 * x * y + t * 1.3) +
    0.025 * Math.sin(t * 0.55)
  );
}

/** Evenly spread points on a unit sphere, nudged by a seeded jitter so they read as grain, not a lattice. */
function fibonacciSphere(n: number, seed0 = 0x9e3779b9) {
  const out = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  const jitter = 1.6 / Math.sqrt(n);
  let seed = seed0;
  const rnd = () => {
    seed = (Math.imul(seed ^ (seed >>> 15), 0x2c1b3c6d) + 0x6d2b79f5) | 0;
    return ((seed >>> 0) / 4294967296) - 0.5;
  };
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = golden * i;
    const x = Math.cos(a) * r + rnd() * jitter;
    const yy = y + rnd() * jitter;
    const z = Math.sin(a) * r + rnd() * jitter;
    const len = Math.hypot(x, yy, z) || 1;
    out[i * 3] = x / len;
    out[i * 3 + 1] = yy / len;
    out[i * 3 + 2] = z / len;
  }
  return out;
}

function unit(latDeg: number, lonDeg: number): [number, number, number] {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
}

/** Unit vectors along the great circle from a to b. */
function slerpPath(a: [number, number, number], b: [number, number, number], steps: number) {
  const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const omega = Math.acos(Math.min(1, Math.max(-1, dot)));
  const so = Math.sin(omega);
  const out = new Float32Array((steps + 1) * 3);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const ka = Math.sin((1 - t) * omega) / so;
    const kb = Math.sin(t * omega) / so;
    out[i * 3] = a[0] * ka + b[0] * kb;
    out[i * 3 + 1] = a[1] * ka + b[1] * kb;
    out[i * 3 + 2] = a[2] * ka + b[2] * kb;
  }
  return out;
}

function glowSprite(rgb: number[]) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, `rgba(${rgb.join(',')},0.9)`);
  grad.addColorStop(0.25, `rgba(${rgb.join(',')},0.35)`);
  grad.addColorStop(1, `rgba(${rgb.join(',')},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return c;
}

const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));

export function NetworkSphere({ labels, className }: { labels: string[]; className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarse = window.matchMedia('(pointer: coarse)').matches;

    // Geometry that does not change with size.
    const hubUnits = HUBS.map(([la, lo]) => unit(la, lo));
    const arcPaths = ARCS.map(([a, b]) => slerpPath(hubUnits[a], hubUnits[b], ARC_STEPS));
    const arcScreen = ARCS.map(() => new Float32Array((ARC_STEPS + 1) * 3)); // x, y, depth per frame
    const hubScreen = new Float32Array(HUBS.length * 4); // x, y, depth, scale
    const hubPing = new Float32Array(HUBS.length);
    const bucketColours = Array.from({ length: BUCKETS }, (_, b) => {
      const k = b / (BUCKETS - 1);
      const rgb = k > 0.9 ? mix(GOLD_BRIGHT, IVORY, (k - 0.9) / 0.2) : mix(GOLD_DEEP, GOLD_BRIGHT, k / 0.9);
      return `rgba(${rgb.join(',')},${(0.06 + 0.6 * k * k).toFixed(3)})`;
    });
    const hubGlow = glowSprite(GOLD_BRIGHT);

    // The web: member nodes on the surface, each tied to its nearest neighbours, and spokes
    // from every hub to the members around it.
    const memberCount = coarse ? 100 : 150;
    const members = fibonacciSphere(memberCount, 0x51f15e);
    const mScreen = new Float32Array(memberCount * 3);
    const mLift = new Float32Array(memberCount);
    const linkList: number[] = [];
    const seen = new Set<number>();
    for (let i = 0; i < memberCount; i++) {
      const near: [number, number][] = [];
      for (let j = 0; j < memberCount; j++) {
        if (j === i) continue;
        const d =
          (members[i * 3] - members[j * 3]) ** 2 +
          (members[i * 3 + 1] - members[j * 3 + 1]) ** 2 +
          (members[i * 3 + 2] - members[j * 3 + 2]) ** 2;
        near.push([d, j]);
      }
      near.sort((a, b) => a[0] - b[0]);
      for (const [, j] of near.slice(0, NEIGHBOURS)) {
        const key = Math.min(i, j) * memberCount + Math.max(i, j);
        if (!seen.has(key)) {
          seen.add(key);
          linkList.push(i, j);
        }
      }
    }
    const links = Int16Array.from(linkList);
    const spokeList: number[] = [];
    hubUnits.forEach(([hx, hy, hz], h) => {
      const near = Array.from({ length: memberCount }, (_, m) => [
        -(hx * members[m * 3] + hy * members[m * 3 + 1] + hz * members[m * 3 + 2]),
        m,
      ]).sort((a, b) => a[0] - b[0]);
      for (const [, m] of near.slice(0, SPOKES_PER_HUB)) spokeList.push(h, m);
    });
    const spokes = Int16Array.from(spokeList);
    const linkBucket = new Uint8Array(links.length / 2 + spokes.length / 2);
    const lineColours = Array.from({ length: LINE_BUCKETS }, (_, b) => {
      const k = b / (LINE_BUCKETS - 1);
      return `rgba(${mix(GOLD_DEEP, GOLD_BRIGHT, k).join(',')},${(0.05 + 0.5 * k * k).toFixed(3)})`;
    });

    // Size-dependent state.
    let size = 0;
    let dpr = 1;
    let count = 0;
    let dots = new Float32Array(0);
    let sx = new Float32Array(0);
    let sy = new Float32Array(0);
    let bucket = new Uint8Array(0);
    let dotPx = new Float32Array(0);

    // Motion state.
    let time = 7.3; // a pleasing still frame for reduced motion
    let yaw = 0.35;
    let yawVel = 0;
    let pitchDrag = 0;
    let tiltX = 0; // eased hover tilt
    let tiltY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let hover = 0;
    let hoverTarget = 0;
    let mx = -9999;
    let my = -9999;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let lastMoveT = 0;
    let pulses: Pulse[] = [];
    let nextPulse = 0.4;

    function resize() {
      const rect = wrap!.getBoundingClientRect();
      const next = Math.max(1, Math.round(rect.width));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      if (next === size && nextDpr === dpr) return;
      size = next;
      dpr = nextDpr;
      canvas!.width = Math.round(size * dpr);
      canvas!.height = Math.round(size * dpr);
      const n = Math.round(Math.min(4000, Math.max(800, size * size * (coarse ? 0.013 : 0.014))));
      if (n !== count) {
        count = n;
        dots = fibonacciSphere(n);
        sx = new Float32Array(n);
        sy = new Float32Array(n);
        bucket = new Uint8Array(n);
        dotPx = new Float32Array(BUCKETS);
      }
      for (let b = 0; b < BUCKETS; b++) dotPx[b] = 0.6 + (b / (BUCKETS - 1)) * 1.0;
    }

    function draw(dt: number) {
      const R = size * 0.34;
      const cx = size / 2;
      const cy = size / 2;
      const D = R * 3.4;

      // Ease hover tilt and pointer influence.
      const ease = 1 - Math.exp(-dt * 3);
      tiltX += (targetTiltX - tiltX) * ease;
      tiltY += (targetTiltY - tiltY) * ease;
      hover += (hoverTarget - hover) * (1 - Math.exp(-dt * 5));

      const yy = yaw + tiltX;
      const pp = Math.max(-0.9, Math.min(1.1, BASE_PITCH + pitchDrag + tiltY));
      const cyw = Math.cos(yy);
      const syw = Math.sin(yy);
      const cpt = Math.cos(pp);
      const spt = Math.sin(pp);
      const t = time;
      const sigma2 = 2 * (size * 0.13) ** 2;

      // Rotate a model-space unit vector scaled by r; writes into out[o..o+2] as screen x, y, depth (-1..1).
      const project = (ux: number, uy: number, uz: number, r: number, out: Float32Array, o: number) => {
        const x1 = ux * cyw + uz * syw;
        const z1 = -ux * syw + uz * cyw;
        const y2 = uy * cpt - z1 * spt;
        const z2 = uy * spt + z1 * cpt;
        const s = D / (D - z2 * r);
        out[o] = cx + x1 * r * s;
        out[o + 1] = cy - y2 * r * s;
        out[o + 2] = z2;
        return s;
      };

      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, size, size);

      // Dots: project, lift the ones under the pointer, sort into brightness buckets.
      const tmp = new Float32Array(3);
      for (let i = 0; i < count; i++) {
        const ux = dots[i * 3];
        const uy = dots[i * 3 + 1];
        const uz = dots[i * 3 + 2];
        const w = wave(ux, uy, uz, t);
        let r = R * (1 + w);
        project(ux, uy, uz, r, tmp, 0);
        let lift = 0;
        if (hover > 0.01 && tmp[2] > -0.2) {
          const dx = tmp[0] - mx;
          const dy = tmp[1] - my;
          lift = hover * Math.exp(-(dx * dx + dy * dy) / sigma2);
          if (lift > 0.01) {
            r *= 1 + 0.16 * lift;
            project(ux, uy, uz, r, tmp, 0);
          }
        }
        sx[i] = tmp[0];
        sy[i] = tmp[1];
        // Brightness from depth, wave crests and the pointer.
        const k = (tmp[2] + 1) / 2;
        const v = Math.min(1, k * k * 0.85 + w * 1.6 + lift * 0.9 + 0.02);
        bucket[i] = Math.max(0, Math.min(BUCKETS - 1, Math.round(v * (BUCKETS - 1))));
      }
      for (let b = 0; b < BUCKETS; b++) {
        const px = dotPx[b];
        const half = px / 2;
        ctx!.beginPath();
        for (let i = 0; i < count; i++) if (bucket[i] === b) ctx!.rect(sx[i] - half, sy[i] - half, px, px);
        ctx!.fillStyle = bucketColours[b];
        ctx!.fill();
      }

      // Hubs sit just above the surface.
      for (let h = 0; h < HUBS.length; h++) {
        const [ux, uy, uz] = hubUnits[h];
        const s = project(ux, uy, uz, R * (1.06 + wave(ux, uy, uz, t)), hubScreen, h * 4);
        hubScreen[h * 4 + 3] = s;
      }

      // Member nodes of the web, lifted under the pointer like the dust.
      for (let m = 0; m < memberCount; m++) {
        const ux = members[m * 3];
        const uy = members[m * 3 + 1];
        const uz = members[m * 3 + 2];
        let r = R * (1.02 + wave(ux, uy, uz, t));
        project(ux, uy, uz, r, mScreen, m * 3);
        let lift = 0;
        if (hover > 0.01 && mScreen[m * 3 + 2] > -0.2) {
          const dx = mScreen[m * 3] - mx;
          const dy = mScreen[m * 3 + 1] - my;
          lift = hover * Math.exp(-(dx * dx + dy * dy) / sigma2);
          if (lift > 0.01) {
            r *= 1 + 0.16 * lift;
            project(ux, uy, uz, r, mScreen, m * 3);
          }
        }
        mLift[m] = lift;
      }

      // Threads: member to member, then hub spokes, batched by brightness.
      const nLinks = links.length / 2;
      const nSpokes = spokes.length / 2;
      for (let l = 0; l < nLinks; l++) {
        const a = links[l * 2];
        const b = links[l * 2 + 1];
        const k = (mScreen[a * 3 + 2] + mScreen[b * 3 + 2] + 2) / 4;
        const v = Math.min(1, k * k * 0.85 + Math.max(mLift[a], mLift[b]) * 0.8);
        linkBucket[l] = Math.round(v * (LINE_BUCKETS - 1));
      }
      for (let q = 0; q < nSpokes; q++) {
        const h = spokes[q * 2];
        const m = spokes[q * 2 + 1];
        const k = (hubScreen[h * 4 + 2] + mScreen[m * 3 + 2] + 2) / 4;
        const v = Math.min(1, k * k + 0.12 + mLift[m] * 0.8);
        linkBucket[nLinks + q] = Math.round(v * (LINE_BUCKETS - 1));
      }
      ctx!.lineWidth = 0.7;
      for (let b = 0; b < LINE_BUCKETS; b++) {
        ctx!.beginPath();
        for (let l = 0; l < nLinks; l++) {
          if (linkBucket[l] !== b) continue;
          const i = links[l * 2] * 3;
          const j = links[l * 2 + 1] * 3;
          ctx!.moveTo(mScreen[i], mScreen[i + 1]);
          ctx!.lineTo(mScreen[j], mScreen[j + 1]);
        }
        for (let q = 0; q < nSpokes; q++) {
          if (linkBucket[nLinks + q] !== b) continue;
          const h = spokes[q * 2] * 4;
          const m = spokes[q * 2 + 1] * 3;
          ctx!.moveTo(hubScreen[h], hubScreen[h + 1]);
          ctx!.lineTo(mScreen[m], mScreen[m + 1]);
        }
        ctx!.strokeStyle = lineColours[b];
        ctx!.stroke();
      }

      // Arcs between hubs, lifted off the surface in the middle.
      ctx!.lineWidth = 0.9;
      for (let a = 0; a < ARCS.length; a++) {
        const path = arcPaths[a];
        const out = arcScreen[a];
        for (let i = 0; i <= ARC_STEPS; i++) {
          const ux = path[i * 3];
          const uy = path[i * 3 + 1];
          const uz = path[i * 3 + 2];
          const lift = 1.06 + 0.12 * Math.sin((Math.PI * i) / ARC_STEPS);
          project(ux, uy, uz, R * (lift + wave(ux, uy, uz, t)), out, i * 3);
        }
        const ring = a < 5;
        const CHUNK = 4;
        for (let i = 0; i < ARC_STEPS; i += CHUNK) {
          const end = Math.min(ARC_STEPS, i + CHUNK);
          const depth = (out[i * 3 + 2] + out[end * 3 + 2]) / 2;
          const k = (depth + 1) / 2;
          ctx!.strokeStyle = `rgba(209,182,121,${((ring ? 0.07 : 0.035) + k * k * (ring ? 0.32 : 0.2)).toFixed(3)})`;
          ctx!.beginPath();
          ctx!.moveTo(out[i * 3], out[i * 3 + 1]);
          for (let j = i + 1; j <= end; j++) ctx!.lineTo(out[j * 3], out[j * 3 + 1]);
          ctx!.stroke();
        }
      }

      // Pulses: a bright head with a fading tail, travelling hub to hub or member to hub.
      for (const p of pulses) {
        const TAIL = p.kind === 'arc' ? 9 : 5;
        for (let k = TAIL; k >= 0; k--) {
          const tt = p.t - k * (p.kind === 'arc' ? 0.022 : 0.05);
          if (tt < 0) continue;
          let x: number;
          let y: number;
          let depth: number;
          if (p.kind === 'arc') {
            const out = arcScreen[p.arc];
            const pos = (p.forward ? tt : 1 - tt) * ARC_STEPS;
            const i0 = Math.min(ARC_STEPS - 1, Math.floor(pos));
            const f = pos - i0;
            x = out[i0 * 3] + (out[(i0 + 1) * 3] - out[i0 * 3]) * f;
            y = out[i0 * 3 + 1] + (out[(i0 + 1) * 3 + 1] - out[i0 * 3 + 1]) * f;
            depth = out[i0 * 3 + 2];
          } else {
            const h = spokes[p.arc * 2] * 4;
            const m = spokes[p.arc * 2 + 1] * 3;
            x = mScreen[m] + (hubScreen[h] - mScreen[m]) * tt;
            y = mScreen[m + 1] + (hubScreen[h + 1] - mScreen[m + 1]) * tt;
            depth = mScreen[m + 2] + (hubScreen[h + 2] - mScreen[m + 2]) * tt;
          }
          const vis = 0.25 + 0.75 * ((depth + 1) / 2);
          if (k === 0) {
            const g = 18 * vis;
            ctx!.globalAlpha = 0.85 * vis;
            ctx!.drawImage(hubGlow, x - g / 2, y - g / 2, g, g);
            ctx!.globalAlpha = 1;
            ctx!.fillStyle = `rgba(237,230,211,${(0.95 * vis).toFixed(3)})`;
            ctx!.beginPath();
            ctx!.arc(x, y, 1.7, 0, Math.PI * 2);
            ctx!.fill();
          } else {
            ctx!.fillStyle = `rgba(230,207,156,${(0.55 * vis * (1 - k / (TAIL + 1))).toFixed(3)})`;
            ctx!.beginPath();
            ctx!.arc(x, y, 1.3 * (1 - k / (TAIL + 2)), 0, Math.PI * 2);
            ctx!.fill();
          }
        }
      }

      // Member nodes: small gold points where threads meet.
      for (let b = 0; b < 3; b++) {
        ctx!.beginPath();
        for (let m = 0; m < memberCount; m++) {
          const k = (mScreen[m * 3 + 2] + 1) / 2;
          const v = Math.min(1, k * k + mLift[m] * 0.8);
          if (Math.min(2, Math.floor(v * 3)) !== b) continue;
          const rr = 0.9 + b * 0.45 + mLift[m] * 0.8;
          ctx!.moveTo(mScreen[m * 3] + rr, mScreen[m * 3 + 1]);
          ctx!.arc(mScreen[m * 3], mScreen[m * 3 + 1], rr, 0, Math.PI * 2);
        }
        ctx!.fillStyle = `rgba(230,207,156,${(0.25 + b * 0.3).toFixed(2)})`;
        ctx!.fill();
      }

      // Hub nodes, back to front, with a glow and a ring when a pulse lands.
      const order = HUBS.map((_, h) => h).sort((a, b) => hubScreen[a * 4 + 2] - hubScreen[b * 4 + 2]);
      for (const h of order) {
        const x = hubScreen[h * 4];
        const y = hubScreen[h * 4 + 1];
        const depth = hubScreen[h * 4 + 2];
        const s = hubScreen[h * 4 + 3];
        const vis = 0.3 + 0.7 * ((depth + 1) / 2);
        const g = (44 + hubPing[h] * 26) * s;
        ctx!.globalAlpha = 0.75 * vis;
        ctx!.drawImage(hubGlow, x - g / 2, y - g / 2, g, g);
        ctx!.globalAlpha = 1;
        if (hubPing[h] > 0.02) {
          ctx!.strokeStyle = `rgba(230,207,156,${(hubPing[h] * 0.6 * vis).toFixed(3)})`;
          ctx!.lineWidth = 1;
          ctx!.beginPath();
          ctx!.arc(x, y, (5 + (1 - hubPing[h]) * 16) * s, 0, Math.PI * 2);
          ctx!.stroke();
        }
        ctx!.fillStyle = `rgba(230,207,156,${vis.toFixed(3)})`;
        ctx!.beginPath();
        ctx!.arc(x, y, 4.2 * s, 0, Math.PI * 2);
        ctx!.fill();

        // Label: above the hub, kept inside the frame, dimmer on the far side.
        const el = labelRefs.current[h];
        if (el) {
          const half = el.offsetWidth / 2;
          const lx = Math.max(half + 2, Math.min(size - half - 2, x));
          const ly = Math.max(el.offsetHeight + 2, y - 12 * s);
          el.style.transform = `translate3d(${(lx - half).toFixed(1)}px,${(ly - el.offsetHeight).toFixed(1)}px,0)`;
          el.style.opacity = (0.35 + 0.65 * ((depth + 1) / 2) ** 1.5).toFixed(3);
        }
      }
    }

    function step(dt: number) {
      time += dt;
      if (!dragging) {
        yaw += (AUTO_SPIN + yawVel) * dt;
        yawVel *= Math.exp(-dt * 1.6);
        pitchDrag *= Math.exp(-dt * 0.8);
      }
      for (let h = 0; h < hubPing.length; h++) hubPing[h] = Math.max(0, hubPing[h] - dt * 0.9);
      nextPulse -= dt;
      if (nextPulse <= 0 && pulses.length < (coarse ? 5 : 9)) {
        pulses.push(
          Math.random() < 0.55
            ? { kind: 'arc', arc: Math.floor(Math.random() * ARCS.length), t: 0, speed: 0.32 + Math.random() * 0.25, forward: Math.random() < 0.5 }
            : { kind: 'spoke', arc: Math.floor(Math.random() * (spokes.length / 2)), t: 0, speed: 0.7 + Math.random() * 0.4, forward: true },
        );
        nextPulse = 0.25 + Math.random() * 0.5;
      }
      // A pulse lands when its head reaches the end; the tail drains for a moment after.
      pulses = pulses.filter((p) => {
        const before = p.t;
        p.t += p.speed * dt;
        if (before < 1 && p.t >= 1) {
          if (p.kind === 'spoke') hubPing[spokes[p.arc * 2]] = 1;
          else hubPing[p.forward ? ARCS[p.arc][1] : ARCS[p.arc][0]] = 1;
        }
        return p.t < 1.2;
      });
    }

    // Clamp a pulse's head at the end of its arc while the tail catches up.
    const drawFrame = (dt: number) => {
      const saved = pulses.map((p) => p.t);
      pulses.forEach((p) => (p.t = Math.min(p.t, 1)));
      draw(dt);
      pulses.forEach((p, i) => (p.t = saved[i]));
    };

    // Loop control: run only when on screen, in a visible tab, and motion is welcome.
    let raf = 0;
    let last = 0;
    let onScreen = false;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      step(dt);
      drawFrame(dt);
      raf = requestAnimationFrame(loop);
    };
    const update = () => {
      const run = onScreen && !document.hidden && !reduceQuery.matches;
      if (run && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      } else if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      if (reduceQuery.matches) drawFrame(1);
    };

    resize();
    drawFrame(1);

    const ro = new ResizeObserver(() => {
      resize();
      if (!raf) drawFrame(1);
    });
    ro.observe(wrap);
    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        update();
      },
      { rootMargin: '80px' },
    );
    io.observe(wrap);
    document.addEventListener('visibilitychange', update);
    reduceQuery.addEventListener('change', update);

    // Pointer: hover tilts and lifts the dots under it; a drag spins the sphere.
    const local = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      return [e.clientX - rect.left, e.clientY - rect.top];
    };
    const onMove = (e: PointerEvent) => {
      if (reduceQuery.matches) return;
      const [x, y] = local(e);
      mx = x;
      my = y;
      hoverTarget = 1;
      if (dragging) {
        const dx = x - lastX;
        const dy = y - lastY;
        const now = performance.now();
        const dts = Math.max(0.008, (now - lastMoveT) / 1000);
        yaw += dx * 0.008;
        pitchDrag = Math.max(-0.8, Math.min(0.8, pitchDrag + dy * 0.005));
        yawVel = Math.max(-3, Math.min(3, (dx * 0.008) / dts - AUTO_SPIN));
        lastX = x;
        lastY = y;
        lastMoveT = now;
      } else if (e.pointerType === 'mouse') {
        targetTiltX = (x / size - 0.5) * 0.7;
        targetTiltY = (y / size - 0.5) * 0.45;
      }
    };
    const onDown = (e: PointerEvent) => {
      if (reduceQuery.matches) return;
      const [x, y] = local(e);
      dragging = true;
      lastX = x;
      lastY = y;
      lastMoveT = performance.now();
      yawVel = 0;
      wrap.setPointerCapture(e.pointerId);
      wrap.dataset.dragging = '';
    };
    const onUp = (e: PointerEvent) => {
      dragging = false;
      delete wrap.dataset.dragging;
      if (wrap.hasPointerCapture(e.pointerId)) wrap.releasePointerCapture(e.pointerId);
      if (e.pointerType !== 'mouse') hoverTarget = 0;
    };
    const onLeave = () => {
      if (dragging) return;
      hoverTarget = 0;
      targetTiltX = 0;
      targetTiltY = 0;
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerdown', onDown);
    wrap.addEventListener('pointerup', onUp);
    wrap.addEventListener('pointercancel', onUp);
    wrap.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', update);
      reduceQuery.removeEventListener('change', update);
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerdown', onDown);
      wrap.removeEventListener('pointerup', onUp);
      wrap.removeEventListener('pointercancel', onUp);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={cn(
        'relative aspect-square cursor-grab touch-pan-y select-none data-[dragging]:cursor-grabbing',
        className,
      )}
    >
      <div aria-hidden className="absolute inset-[12%] -z-10 rounded-full bg-[radial-gradient(circle,rgb(209_182_121/0.16),transparent_68%)]" />
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
      <ul aria-label="The Agentic Finance Network connects" className="pointer-events-none absolute inset-0">
        {labels.map((label, i) => (
          <li
            key={label}
            ref={(el) => {
              labelRefs.current[i] = el;
            }}
            className="absolute left-0 top-0 whitespace-nowrap font-mono text-[10.5px] uppercase tracking-[0.14em] text-paper opacity-0 will-change-transform sm:text-[12px]"
          >
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
