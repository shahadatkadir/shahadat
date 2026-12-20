// Shared state for the global 3D scene. Plain objects, so nothing re-renders.

export const pointer = { x: 0, y: 0, sx: 0, sy: 0 }; // raw (-1..1) and smoothed

// Must match the section ids in the page (same order as the acts)
export const SECTION_IDS = ["home", "about", "skills", "csslab", "projects", "education", "contact"];

export const scene = {
  w: SECTION_IDS.map((_, i) => (i === 0 ? 1 : 0)), // visibility weight of each act (0..1)
  p: 0, // overall scroll progress (0..1)
  bounds: SECTION_IDS.map(() => null), // { top, bottom } of each section in document pixels
};

export const ease = (v) => {
  const x = Math.min(1, Math.max(0, v));
  return x * x * (3 - 2 * x);
};

// World-space size of the z=0 plane as seen by the camera
export function planeSize(camera, aspect) {
  const h = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360);
  return { w: h * aspect, h };
}

export function screenToWorld(clientX, clientY, camera, rect) {
  const { w, h } = planeSize(camera, rect.width / rect.height);
  return {
    x: camera.position.x + ((clientX - rect.left) / rect.width - 0.5) * w,
    y: camera.position.y - ((clientY - rect.top) / rect.height - 0.5) * h,
  };
}

// Click-burst event bus
const listeners = new Set();
export function onBurst(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
export function emitBurst(payload) {
  listeners.forEach((cb) => cb(payload));
}

// Home position of orbit slot `i` at time `t`, around the hero photo.
export function orbitHome(i, count, t, L, out) {
  const a = t * 0.35 + (i / count) * Math.PI * 2;
  out.x = L.cx + Math.cos(a) * L.rx + pointer.sx * 0.9;
  out.y = L.cy + Math.sin(a) * L.ry + pointer.sy * 0.6;
  out.z = Math.sin(a * 1.7 + i) * 0.5;
  return out;
}