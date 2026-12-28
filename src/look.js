// Materiais, luz de estudio e texturas do rack. Tudo desenhado em codigo.
import * as THREE from "three";

const cv = (w, h) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")];
};
const tex = (c, color) => {
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 8;
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  return t;
};
/* ruido fino: sx e sy esticam o grao, para pintura a po ou metal escovado */
const grain = (n, sx, sy, lo, hi) => {
  const [a, x] = cv(n / sx, n / sy),
    d = x.createImageData(a.width, a.height);
  for (let i = 0; i < d.data.length; i += 4) {
    d.data[i] = d.data[i + 1] = d.data[i + 2] = lo + Math.random() * (hi - lo);
    d.data[i + 3] = 255;
  }
  x.putImageData(d, 0, 0);
  const [b, y] = cv(n, n);
  y.drawImage(a, 0, 0, n, n);
  const t = tex(b);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};

export function mats(C, small) {
  const n = small ? 256 : 512,
    powder = grain(n, 1, 1, 90, 165),
    brushed = grain(n, 32, 1, 110, 200),
    smudge = grain(256, 42, 42, 150, 235);
  powder.repeat.set(3, 3);
  brushed.repeat.set(1, 2);
  const M = (color, o = {}) =>
    new THREE.MeshPhysicalMaterial({ color, roughness: 0.4, metalness: 0, ...o });
  const paint = (color, o) =>
    M(color, { roughness: 0.46, bumpMap: powder, bumpScale: 0.22, clearcoat: 0.22, clearcoatRoughness: 0.4, ...o });
  const plastic = (color) => M(color, { roughness: 0.34, clearcoat: 0.5, clearcoatRoughness: 0.28 });
  return {
    white: paint(0xe2e6ea),
    graph: paint(0x2a2e33, { metalness: 0.55, roughness: 0.42 }),
    panel: M(0x15181c, { metalness: 0.75, roughness: 0.5, bumpMap: brushed, bumpScale: 0.25 }),
    dark: M(0x08090b, { roughness: 0.62 }),
    steel: M(0xc3c8ce, { metalness: 0.85, roughness: 0.44, roughnessMap: smudge }),
    gold: M(0xffb648, { metalness: 1, roughness: 0.25 }),
    blue: plastic(C.blue),
    orange: plastic(C.orange),
    green: plastic(C.green),
    brown: plastic(C.brown),
    yellow: plastic(C.yellow),
    clear: M(0xdfe8ee, { roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.72 }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0x000000,
      roughness: 0.08,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
    }),
    ledOn: new THREE.MeshBasicMaterial({ color: 0x3dffa0, toneMapped: false }),
  };
}

/* estudio escuro com paineis de luz: e o que desenha os reflexos no metal */
export function studio() {
  const s = new THREE.Scene(),
    room = new THREE.Mesh(
      new THREE.BoxGeometry(30, 20, 30),
      new THREE.MeshBasicMaterial({ color: 0x565c66, side: THREE.BackSide }),
    );
  s.add(room);
  const soft = (w, h, x, y, z, k, tint = 0xffffff) => {
    const m = new THREE.MeshBasicMaterial({ color: tint, side: THREE.DoubleSide });
    m.color.multiplyScalar(k);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
    p.position.set(x, y, z);
    p.lookAt(0, 0, 0);
    s.add(p);
  };
  soft(9, 14, -13, 4, 6, 7, 0xfff4e6);
  soft(3, 16, 13, 2, 4, 9, 0xeaf1ff);
  soft(16, 6, 0, 9.5, 2, 6);
  soft(12, 5, 3, 3, 14, 3);
  soft(20, 3, 0, -8, 9, 0.9);
  return s;
}

/* serigrafia: um plano transparente desenhado em canvas */
export function decal(w, h, draw, px = 512, solid = false) {
  const [c, x] = cv(px, Math.round((px * h) / w)),
    t = tex(c, true),
    paint = () => {
      x.clearRect(0, 0, c.width, c.height);
      x.textAlign = "left";
      x.textBaseline = "alphabetic";
      draw(x, c.width, c.height);
      t.needsUpdate = true;
    };
  paint();
  const o = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    solid
      ? new THREE.MeshBasicMaterial({ map: t, toneMapped: false })
      : new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.6, depthWrite: false }),
  );
  decals.push(paint);
  return o;
}
const decals = [];
export const redraw = () => decals.forEach((f) => f());

/* tomada RJ45 vista de frente */
export function socket() {
  const [c, x] = cv(128, 128);
  x.fillStyle = "#0b0c0e";
  x.fillRect(0, 0, 128, 128);
  x.fillStyle = "#000";
  x.beginPath();
  x.moveTo(16, 26);
  x.lineTo(112, 26);
  x.lineTo(112, 88);
  x.lineTo(90, 88);
  x.lineTo(90, 100);
  x.lineTo(76, 100);
  x.lineTo(76, 112);
  x.lineTo(52, 112);
  x.lineTo(52, 100);
  x.lineTo(38, 100);
  x.lineTo(38, 88);
  x.lineTo(16, 88);
  x.closePath();
  x.fill();
  x.strokeStyle = "#2c3036";
  x.lineWidth = 3;
  x.stroke();
  for (let i = 0; i < 8; i++) {
    const g = x.createLinearGradient(0, 28, 0, 56);
    g.addColorStop(0, "#f2c25a");
    g.addColorStop(1, "#5a3f0c");
    x.fillStyle = g;
    x.fillRect(27 + i * 9.8, 28, 5, 28);
  }
  return new THREE.MeshStandardMaterial({ map: tex(c, true), roughness: 0.45 });
}

let gm;
/* grade perfurada das baias */
export function mesh() {
  if (gm) return gm;
  const [c, x] = cv(256, 298);
  x.fillStyle = "#4a5058";
  x.fillRect(0, 0, 256, 298);
  for (let r = 0; r < 17; r++)
    for (let k = 0; k < 14; k++) {
      const X = 12 + k * 19 + (r % 2 ? 9.5 : 0),
        Y = 13 + r * 17;
      if (X > 248) continue;
      x.fillStyle = "#6b727b";
      x.beginPath();
      x.arc(X, Y + 1.4, 7.4, 0, 7);
      x.fill();
      x.fillStyle = "#050607";
      x.beginPath();
      x.arc(X, Y, 7, 0, 7);
      x.fill();
    }
  gm = new THREE.MeshStandardMaterial({ map: tex(c, true), roughness: 0.42, metalness: 0.45 });
  return gm;
}

/* brilho em volta das luzes */
export function glow() {
  const [c, x] = cv(64, 64),
    g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,.8)");
  g.addColorStop(0.3, "rgba(255,255,255,.2)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  return new THREE.MeshBasicMaterial({
    map: tex(c, true),
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
}
