import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { createCables } from "./cables.js";
import { mats, studio, decal, redraw, socket, mesh as grille, glow } from "./look.js";

const C = {
  blue: 0x1d4dff,
  orange: 0xff6a13,
  green: 0x12a45c,
  brown: 0x8a4b23,
  white: 0xf3f4f2,
  graph: 0x24272b,
  yellow: 0xffc21a,
};
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  lerp = (a, b, t) => a + (b - a) * t,
  ss = (t) => t * t * (3 - 2 * t);
const backOut = (t) => {
  const c = 1.5;
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};

export function createScene(canvas, { reduced = false, small = false, lite = false } = {}) {
  const R = new THREE.WebGLRenderer({
    canvas,
    antialias: !lite,
    alpha: true,
    powerPreference: "high-performance",
  });
  R.outputColorSpace = THREE.SRGBColorSpace;
  R.toneMapping = THREE.NeutralToneMapping;
  R.toneMappingExposure = 1;
  R.shadowMap.enabled = !lite;
  R.shadowMap.type = THREE.PCFShadowMap;
  const S = new THREE.Scene(),
    cam = new THREE.PerspectiveCamera(28, 1, 0.1, 120);
  const pm = new THREE.PMREMGenerator(R);
  S.environment = pm.fromScene(studio(), 0.02).texture;
  const key = new THREE.DirectionalLight(0xfffaf3, 2.1);
  key.position.set(-6, 13, 11);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(small ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -9, right: 9, top: 12, bottom: -6, near: 1, far: 40 });
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.03;
  key.shadow.radius = 5;
  key.target.position.set(0, 3.5, 0);
  S.add(key, key.target);
  const rim = new THREE.DirectionalLight(0xffffff, 1.3);
  rim.position.set(9, 6, -5);
  S.add(rim);
  /* luz que sai da tela e dos leds quando a sala apaga */
  const lamp = new THREE.PointLight(0x5f8bff, 0, 9, 1.6),
    warm = new THREE.PointLight(0x3dffa0, 0, 6, 1.8);
  S.add(lamp, warm);

  const mat = mats(C, small);
  const mesh = (g, m, x = 0, y = 0, z = 0, p) => {
    const o = new THREE.Mesh(g, m);
    o.position.set(x, y, z);
    o.castShadow = o.receiveShadow = true;
    p && p.add(o);
    return o;
  };
  const rb = (w, h, d, r = 0.06) => new RoundedBoxGeometry(w, h, d, 3, r);
  const inst = (g, m, list, p) => {
    const o = new THREE.InstancedMesh(g, m, list.length),
      t = new THREE.Object3D();
    list.forEach((q, i) => {
      t.position.set(q[0], q[1], q[2]);
      t.rotation.set(q[3] || 0, q[4] || 0, q[5] || 0);
      t.updateMatrix();
      o.setMatrixAt(i, t.matrix);
    });
    o.castShadow = true;
    o.receiveShadow = true;
    p.add(o);
    return o;
  };

  const rack = new THREE.Group();
  S.add(rack);
  const W = 4.6,
    D = 3,
    F = D / 2,
    H = 7.15;
  /* chassis */
  const frame = new THREE.Group();
  rack.add(frame);
  for (const x of [-1, 1])
    for (const z of [-1, 1])
      mesh(rb(0.3, H, 0.3, 0.05), mat.white, x * (W / 2 + 0.12), H / 2 + 0.2, z * (F - 0.05), frame);
  mesh(rb(W + 0.75, 0.28, D + 0.35, 0.09), mat.white, 0, H + 0.3, 0, frame);
  mesh(rb(W + 0.75, 0.3, D + 0.35, 0.09), mat.white, 0, 0.22, 0, frame);
  for (const x of [-1, 1])
    for (const z of [-1, 1])
      mesh(
        new THREE.CylinderGeometry(0.2, 0.24, 0.2, 24),
        mat.dark,
        x * (W / 2 - 0.1),
        -0.02,
        z * (F - 0.25),
        frame,
      );
  const holes = [];
  for (const x of [-1, 1])
    for (let i = 0; i < 42; i++) holes.push([x * (W / 2 + 0.12), 0.55 + (i * (H - 0.7)) / 41, F + 0.102]);
  inst(new THREE.BoxGeometry(0.1, 0.085, 0.01), mat.dark, holes, frame);

  /* modulos */
  const mods = [];
  let y = 0.42;
  const mod = (name, h, face) => {
    const g = new THREE.Group();
    g.position.y = y + h / 2;
    y += h + 0.07;
    rack.add(g);
    mesh(rb(W - 0.1, h - 0.06, D - 0.25, 0.05), mat.graph, 0, 0, -0.1, g);
    mesh(rb(W + 0.5, h, 0.14, 0.05), face, 0, 0, F + 0.2, g);
    const sc = [];
    for (const a of [-1, 1])
      for (const b of [-1, 1]) sc.push([a * (W / 2 + 0.13), b * (h / 2 - 0.16), F + 0.28, Math.PI / 2]);
    inst(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 18), mat.steel, sc, g);
    const vents = [];
    for (const a of [-1, 1])
      for (let k = 0; k < 9; k++) vents.push([a * (W / 2 - 0.045), 0, -1.05 + k * 0.23]);
    inst(new THREE.BoxGeometry(0.012, Math.max(0.2, h - 0.42), 0.09), mat.dark, vents, g);
    g.userData = { name, h, y0: g.position.y, out: 0, pull: 0 };
    mods.push(g);
    return g;
  };
  const fz = F + 0.28;

  /* serigrafia dos paineis */
  const tag = (g, w, h, x, y, draw, px = 512) => {
    const o = decal(w, h, draw, px);
    o.position.set(x, y, fz + 0.004);
    g.add(o);
    return o;
  };
  const type = (x, s, w = 700) => (x.font = `${w} ${s}px "Archivo Variable",sans-serif`);

  /* nobreak com placa do nome */
  const ups = mod("ups", 1, mat.graph);
  {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 170;
    const x = c.getContext("2d");
    x.fillStyle = "#f3f4f2";
    x.font = '800 150px "Archivo Variable",sans-serif';
    x.fontStretch = "expanded";
    x.textBaseline = "middle";
    x.textAlign = "left";
    x.fillText("BERTOLDI", 6, 92);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    const p = new THREE.Mesh(
      new THREE.PlaneGeometry(2.7, 0.45),
      new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.5 }),
    );
    p.position.set(-0.62, 0, fz + 0.003);
    ups.add(p);
    ups.userData.plate = [c, x, t];
  }
  mesh(rb(0.98, 0.56, 0.05, 0.05), mat.dark, 1.42, 0, fz, ups);
  const lcd = decal(
    0.86,
    0.44,
    (x, w, h) => {
      x.fillStyle = "#06180f";
      x.fillRect(0, 0, w, h);
      x.fillStyle = "#5dffa8";
      type(x, h * 0.36, 750);
      x.fillText("100%", w * 0.07, h * 0.44);
      type(x, h * 0.15, 600);
      x.fillText("220 V   60 Hz", w * 0.07, h * 0.66);
      for (let i = 0; i < 8; i++) x.fillRect(w * (0.07 + i * 0.108), h * 0.77, w * 0.085, h * 0.12);
    },
    384,
    true,
  );
  lcd.position.set(1.42, 0, fz + 0.03);
  ups.add(lcd);
  mesh(new THREE.TorusGeometry(0.105, 0.016, 12, 40), mat.ledOn, 2.13, 0, fz + 0.012, ups).castShadow = false;
  mesh(new THREE.CylinderGeometry(0.085, 0.09, 0.05, 32), mat.steel, 2.13, 0, fz + 0.02, ups).rotation.x =
    Math.PI / 2;

  /* servidor (bot) */
  const srv = mod("bot", 1.02, mat.white);
  const drives = [];
  for (let i = 0; i < 8; i++) {
    const d = new THREE.Group();
    d.position.set(-1.88 + i * 0.47, 0, fz - 0.02);
    srv.add(d);
    mesh(rb(0.41, 0.76, 0.3, 0.04), mat.graph, 0, 0, 0, d);
    mesh(rb(0.3, 0.1, 0.06, 0.02), mat[["orange", "blue", "green", "brown"][i % 4]], 0, 0.2, 0.16, d);
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(0.31, 0.36), grille());
    gr.position.set(0, -0.12, 0.1525);
    const dl = new THREE.Mesh(new THREE.CircleGeometry(0.018, 14), mat.ledOn);
    dl.position.set(0.13, 0.335, 0.153);
    d.add(gr, dl);
    drives.push(d);
  }
  const kn2 = mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 32), mat.green, 2.02, 0.18, fz + 0.03, srv);
  kn2.rotation.x = Math.PI / 2;

  /* 42 lampadas (homologacao) */
  const hom = mod("hom", 1.36, mat.white);
  const lamps = [];
  mesh(rb(4.42, 1.14, 0.05, 0.05), mat.panel, 0, 0, fz, hom);
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 14; c++) lamps.push([-2.02 + c * 0.311, 0.35 - r * 0.35, fz + 0.05, Math.PI / 2]);
  inst(new THREE.CylinderGeometry(0.098, 0.104, 0.05, 28), mat.steel, lamps, hom);
  const bulbs = inst(
    new THREE.SphereGeometry(0.07, 20, 14),
    new THREE.MeshBasicMaterial({ toneMapped: false }),
    lamps.map((q) => [q[0], q[1], fz + 0.075]),
    hom,
  );
  bulbs.castShadow = false;
  const halo = inst(
    new THREE.PlaneGeometry(0.62, 0.62),
    glow(),
    lamps.map((q) => [q[0], q[1], fz + 0.15]),
    hom,
  );
  halo.castShadow = halo.receiveShadow = false;
  tag(
    hom,
    4.42,
    1.14,
    0,
    0,
    (x, w, h) => {
      x.fillStyle = "#aeb6be";
      x.textAlign = "center";
      type(x, h * 0.062, 600);
      for (let r = 0; r < 3; r++)
        for (let c = 0; c < 14; c++)
          x.fillText(
            r * 14 + c + 1,
            ((-2.02 + c * 0.311) / 4.42 + 0.5) * w,
            (0.5 - (0.35 - r * 0.35 - 0.165) / 1.14) * h,
          );
    },
    1600,
  ).position.z = fz + 0.028;
  const cOn = new THREE.Color(0x19e07a),
    cOff = new THREE.Color(0x1d2320),
    hOn = new THREE.Color(0x0f8a4a),
    hOff = new THREE.Color(0);
  const cBad = new THREE.Color(0xff3a1f),
    hBad = new THREE.Color(0x9a1d0a);
  let lit = "";
  const flip = new Set();
  let show = null;
  const setLit = (n) => {
    n = Math.round(show ? show.n : n);
    const key = n + "|" + [...flip] + "|" + (show ? show.bad : "");
    if (key === lit) return;
    lit = key;
    for (let i = 0; i < 42; i++) {
      const on = i < n !== (flip.has(i) && !show),
        bad = show && i < n && show.bad.includes(i);
      bulbs.setColorAt(i, bad ? cBad : on ? cOn : cOff);
      halo.setColorAt(i, bad ? hBad : on ? hOn : hOff);
    }
    bulbs.instanceColor.needsUpdate = halo.instanceColor.needsUpdate = true;
  };
  setLit(0);

  /* tela do NOC */
  const noc = mod("noc", 1.78, mat.white);
  mesh(rb(3.72, 1.52, 0.12, 0.08), mat.dark, -0.35, 0, fz, noc);
  const sc = document.createElement("canvas");
  const sq = small ? 1 : 1.5;
  sc.width = 1024 * sq;
  sc.height = 400 * sq;
  const sx = sc.getContext("2d"),
    stx = new THREE.CanvasTexture(sc);
  stx.colorSpace = THREE.SRGBColorSpace;
  stx.anisotropy = 8;
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(3.5, 1.367),
    new THREE.MeshBasicMaterial({ map: stx, toneMapped: false }),
  );
  screen.position.set(-0.35, 0, fz + 0.064);
  noc.add(screen);
  /* vidro por cima da tela: so reflexo */
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 1.367), mat.glass);
  glass.position.set(-0.35, 0, fz + 0.068);
  noc.add(glass);
  const kn = [mat.orange, mat.blue].map((m, i) => {
    const k = mesh(
      new THREE.CylinderGeometry(0.21, 0.225, 0.17, 40),
      m,
      1.98,
      0.42 - i * 0.6,
      fz + 0.07,
      noc,
    );
    k.rotation.x = Math.PI / 2;
    mesh(rb(0.04, 0.02, 0.16, 0.01), mat.white, 0, 0.09, -0.1, k);
    return k;
  });
  const alarm = mesh(
    new THREE.SphereGeometry(0.11, 24, 16),
    new THREE.MeshStandardMaterial({
      color: 0x2bd67b,
      emissive: 0x2bd67b,
      emissiveIntensity: 0.9,
      roughness: 0.3,
    }),
    1.98,
    -0.55,
    fz + 0.04,
    noc,
  );
  const nodes = [
    [512, 200, 17],
    [250, 200, 13],
    [774, 200, 13],
    ...[
      [110, 90],
      [120, 300],
      [250, 60],
      [262, 345],
      [385, 95],
      [390, 310],
    ].map((a) => [...a, 8]),
    ...[
      [640, 85],
      [640, 320],
      [765, 55],
      [778, 345],
      [900, 95],
      [915, 300],
    ].map((a) => [...a, 8]),
  ];
  const links = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [1, 5],
    [1, 6],
    [1, 7],
    [1, 8],
    [2, 9],
    [2, 10],
    [2, 11],
    [2, 12],
    [2, 13],
    [2, 14],
  ];
  let down = -1,
    allDown = false;
  const txt = (s, x, y, size, color = "#8fa6d6", w = 600, al = "left") => {
    sx.fillStyle = color;
    sx.textAlign = al;
    sx.font = `${w} ${size}px "Archivo Variable",sans-serif`;
    sx.fillText(s, x, y);
  };
  const dot = (x, y, r, c, a = 1) => {
    sx.fillStyle = c;
    sx.globalAlpha = a;
    sx.beginPath();
    sx.arc(x, y, r, 0, 7);
    sx.fill();
    sx.globalAlpha = 1;
  };
  const wave = (i) => 0.5 + 0.22 * Math.sin(i * 0.5) + 0.16 * Math.sin(i * 1.3) + 0.1 * Math.sin(i * 2.9);
  const chart = (x, y, w, h, k, color, dead) => {
    const n = 26;
    sx.beginPath();
    for (let i = 0; i <= n; i++) sx.lineTo(x + (i / n) * w, y + h - (dead && i > n - 7 ? 0.03 : wave(i + k)) * h);
    sx.strokeStyle = color;
    sx.lineWidth = 3;
    sx.lineJoin = "round";
    sx.stroke();
    sx.lineTo(x + w, y + h);
    sx.lineTo(x, y + h);
    sx.globalAlpha = 0.16;
    sx.fillStyle = color;
    sx.fill();
    sx.globalAlpha = 1;
  };
  const lostNodes = () => new Set(cables.lost.map((c) => 3 + (c.i % 12)));
  const drawNoc = (t) => {
    sx.setTransform(sq, 0, 0, sq, 0, 0);
    const lost = lostNodes();
    if (down > 0) lost.add(down);
    const bad = allDown || lost.size > 0,
      up = allDown ? 0 : 12 - lost.size,
      tick = Math.floor(t * 2);
    sx.fillStyle = "#070d1c";
    sx.fillRect(0, 0, 1024, 400);
    sx.fillStyle = "#0c1530";
    sx.fillRect(0, 0, 1024, 46);
    txt("NOC", 22, 32, 24, "#fff", 800);
    txt(new Date(1e3 * (36120 + Math.floor(t))).toISOString().slice(11, 19), 1002, 32, 22, "#c9d6f5", 650, "right");
    sx.fillStyle = bad ? "#e03a1e" : "#0f8f4d";
    sx.beginPath();
    sx.roundRect(98, 11, 96, 25, 12);
    sx.fill();
    txt(bad ? "ALERT" : "OK", 146, 30, 17, "#fff", 800, "center");
    /* mapa da rede */
    sx.save();
    sx.translate(-32, 62);
    sx.scale(0.66, 0.8);
    sx.lineCap = "round";
    links.forEach(([a, b], i) => {
      const A = nodes[a],
        B = nodes[b],
        cut = allDown || lost.has(b);
      sx.strokeStyle = cut ? "#ff4b2e" : "#35508f";
      sx.lineWidth = cut ? 6 : 4;
      sx.setLineDash(cut ? [4, 16] : []);
      sx.beginPath();
      sx.moveTo(A[0], A[1]);
      sx.lineTo(B[0], B[1]);
      sx.stroke();
      sx.setLineDash([]);
      if (!cut) {
        const k = (t * 0.55 + i * 0.27) % 1;
        dot(lerp(A[0], B[0], k), lerp(A[1], B[1], k), 5.5, "#dfe9ff");
      }
    });
    nodes.forEach((n, i) => {
      const cut = allDown || lost.has(i),
        c = cut ? "#ff4b2e" : i < 3 ? "#ffc21a" : "#36e08a",
        k = n[2] * (cut ? 1.6 + 0.4 * Math.sin(t * 9) : 1.35);
      dot(n[0], n[1], k * 2, c, 0.22);
      dot(n[0], n[1], k, c);
    });
    sx.restore();
    /* numeros e graficos */
    const X = 632;
    txt("AP", X, 82, 19);
    txt(up + "/12", X, 128, 46, bad ? "#ff8a73" : "#fff", 800);
    txt("PING", X + 190, 82, 19);
    txt(allDown ? "--" : 9 + Math.round(wave(Math.floor(t)) * 5) + " ms", X + 190, 128, 46, "#fff", 800);
    ["#4d8dff", "#36e08a"].forEach((c, k) => {
      const y = 158 + k * 114;
      sx.fillStyle = "#0b1329";
      sx.fillRect(X, y, 370, 100);
      sx.fillStyle = "#172445";
      for (let q = 1; q < 4; q++) sx.fillRect(X, y + q * 25, 370, 1);
      chart(X, y + 24, 370, 76, tick + k * 40, allDown ? "#ff4b2e" : c, allDown);
      txt(k ? "LINK B" : "LINK A", X + 10, y + 22, 17, "#c9d6f5", 700);
    });
    stx.needsUpdate = true;
  };

  /* rede: switch + patch panel + cabos */
  const net = mod("net", 1.6, mat.graph);
  net.children[1].visible = false;
  net.children[2].visible = false;
  const ports = [],
    leds = [];
  const rowY = [-0.52, 0.52];
  rowY.forEach((py, k) => {
    mesh(rb(W + 0.5, 0.54, 0.16, 0.05), k ? mat.graph : mat.white, 0, py, F + 0.2, net);
    for (let i = 0; i < 16; i++) ports.push([-1.95 + i * 0.26, py, fz + 0.004]);
  });
  inst(rb(0.215, 0.215, 0.05, 0.02), mat.steel, ports, net);
  inst(
    new THREE.PlaneGeometry(0.19, 0.19),
    socket(),
    ports.map((q) => [q[0], q[1], q[2] + 0.027]),
    net,
  ).castShadow = false;
  rowY.forEach((py, k) =>
    tag(
      net,
      4.4,
      0.13,
      0,
      py + (k ? 0.19 : -0.19),
      (x, w, h) => {
        x.fillStyle = k ? "#c5cbd1" : "#33383d";
        x.textAlign = "center";
        type(x, h * 0.78, 650);
        for (let i = 0; i < 16; i++) x.fillText(i + 1, ((-1.95 + i * 0.26) / 4.4 + 0.5) * w, h * 0.78);
      },
      1400,
    ),
  );
  for (let i = 0; i < 16; i++) leds.push([-1.95 + i * 0.26, -0.35, fz + 0.01]);
  const ledM = inst(
    new THREE.BoxGeometry(0.07, 0.035, 0.02),
    new THREE.MeshBasicMaterial({ toneMapped: false }),
    leds,
    net,
  );
  const cables = createCables(net, mat, fz, rb, { small, reduced });

  /* feixe de cabos no chao: 4 pares */
  const trunk = new THREE.Group();
  rack.add(trunk);
  ["orange", "white", "green", "white", "blue", "white", "brown", "white"].forEach((w, i) => {
    const pts = [];
    for (let k = 0; k <= 26; k++) {
      const t = k / 26,
        a = (i / 8) * 6.283 + t * 13,
        r = 0.17;
      const bx = lerp(1.6, 11, Math.pow(t, 1.15)),
        bz = -1.2 + Math.sin(t * 3.1) * 3.6;
      pts.push(
        new THREE.Vector3(bx + Math.cos(a) * r * 0.4, 0.12 + (Math.sin(a) + 1) * r, bz + Math.cos(a) * r),
      );
    }
    mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.075, 8), mat[w], 0, -0.12, 0, trunk);
  });

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: 0.22 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.12;
  floor.receiveShadow = true;
  S.add(floor);

  /* braco robotico */
  const arm = new THREE.Group();
  arm.position.set(-0.95, H + 0.44, 0.1);
  rack.add(arm);
  mesh(new THREE.CylinderGeometry(0.62, 0.7, 0.24, 48), mat.graph, 0, 0.12, 0, arm);
  const yaw = new THREE.Group();
  yaw.position.y = 0.24;
  arm.add(yaw);
  mesh(new THREE.CylinderGeometry(0.46, 0.52, 0.3, 48), mat.orange, 0, 0.15, 0, yaw);
  const joint = (p, y, r, l) => {
    const g = new THREE.Group();
    g.position.y = y;
    p.add(g);
    const c = mesh(new THREE.CylinderGeometry(r, r, l, 40), mat.graph, 0, 0, 0, g);
    c.rotation.z = Math.PI / 2;
    const e = mesh(new THREE.CylinderGeometry(r * 0.55, r * 0.55, l + 0.06, 32), mat.steel, 0, 0, 0, g);
    e.rotation.z = Math.PI / 2;
    return g;
  };
  const sh = joint(yaw, 0.5, 0.3, 0.62);
  for (const s of [-1, 1]) mesh(rb(0.13, 1.55, 0.34, 0.06), mat.orange, s * 0.2, 0.72, 0, sh);
  const hose = new THREE.CatmullRomCurve3(
    [
      [0, 0.1, -0.2],
      [0, 0.5, -0.42],
      [0, 1.05, -0.42],
      [0, 1.45, -0.16],
    ].map((p) => new THREE.Vector3(...p)),
  );
  mesh(new THREE.TubeGeometry(hose, 30, 0.05, 10), mat.dark, 0, 0, 0, sh);
  const el = joint(sh, 1.45, 0.25, 0.6);
  mesh(rb(0.26, 1.2, 0.3, 0.08), mat.orange, 0, 0.6, 0, el);
  const wr = joint(el, 1.22, 0.19, 0.44);
  const head = new THREE.Group();
  wr.add(head);
  mesh(rb(0.62, 0.5, 0.6, 0.16), mat.white, 0, 0.04, 0.26, head);
  const eye = new THREE.Group();
  eye.position.set(0, 0.05, 0.57);
  head.add(eye);
  const ring = mesh(new THREE.CylinderGeometry(0.19, 0.21, 0.12, 40), mat.graph, 0, 0, 0, eye);
  ring.rotation.x = Math.PI / 2;
  const iris = mesh(
    new THREE.SphereGeometry(0.15, 32, 20),
    new THREE.MeshPhysicalMaterial({
      color: 0x0b1a4a,
      emissive: 0x2f6bff,
      emissiveIntensity: 0.8,
      roughness: 0.05,
      clearcoat: 1,
    }),
    0,
    0,
    0.02,
    eye,
  );
  iris.scale.z = 0.55;
  for (const s of [-1, 1]) {
    const f = mesh(rb(0.09, 0.13, 0.46, 0.03), mat.graph, s * 0.24, -0.24, 0.55, head);
    f.rotation.y = s * -0.12;
  }

  /* alcas de puxar, uma de cada lado das gavetas */
  mods.forEach((g) => {
    if (g === net) return;
    const h = Math.min(0.62, g.userData.h * 0.55);
    for (const a of [-1, 1]) {
      const c = new THREE.CatmullRomCurve3(
        [
          [0, -h / 2, 0],
          [0, -h / 2, 0.17],
          [0, h / 2, 0.17],
          [0, h / 2, 0],
        ].map((p) => new THREE.Vector3(...p)),
        false,
        "catmullrom",
        0.08,
      );
      mesh(new THREE.TubeGeometry(c, 28, 0.03, 10), mat.steel, a * (W / 2 + 0.17), 0, F + 0.26, g);
    }
  });

  /* sombra de contato: escurece onde uma peca encosta na outra */
  {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const x = c.getContext("2d"),
      gr = x.createRadialGradient(64, 64, 18, 64, 64, 64);
    gr.addColorStop(0, "rgba(0,0,0,.62)");
    gr.addColorStop(0.55, "rgba(0,0,0,.26)");
    gr.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = gr;
    x.fillRect(0, 0, 128, 128);
    const m = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false });
    const p = new THREE.Mesh(new THREE.PlaneGeometry(W + 2.6, D + 2.4), m);
    p.rotation.x = -Math.PI / 2;
    p.position.y = -0.115;
    rack.add(p);
  }

  /* areas de toque: caixas invisiveis, mais baratas que testar cada peca */
  const picks = [],
    ghost = new THREE.MeshBasicMaterial({ visible: false });
  const touch = (k, w, h, d, x, y, z, parent, i = 0) => {
    const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), ghost);
    o.position.set(x, y, z);
    o.userData = { k, i };
    parent.add(o);
    picks.push(o);
  };
  touch("cable", 4.5, 1.75, 0.95, 0, -0.1, fz + 0.52, net);
  touch("light", 0.52, 0.52, 0.42, 1.98, 0.42, fz + 0.1, noc);
  touch("spin", 0.52, 0.52, 0.42, 1.98, -0.18, fz + 0.1, noc);
  touch("screen", 3.6, 1.45, 0.16, -0.35, 0, fz, noc);
  touch("lamp", 4.42, 1.14, 0.16, 0, 0, fz, hom);
  drives.forEach((d, i) => touch("drive", 0.44, 0.8, 0.5, 0, 0, 0, d, i));
  touch("power", 0.42, 0.42, 0.3, 2.13, 0, fz, ups);
  touch("arm", 1.5, 3.3, 1.6, 0, 1.7, 0.4, arm);
  touch("body", W + 0.8, H + 0.6, D + 0.1, 0, H / 2 + 0.2, -0.05, rack);

  /* pecas soltas da explosao */
  const nb = small ? 70 : 120,
    bits = ["orange", "blue", "green", "yellow", "white", "steel"].map((k, i) => {
      const g =
        i % 3 === 0
          ? rb(0.17, 0.17, 0.26, 0.03)
          : i % 3 === 1
            ? new THREE.CylinderGeometry(0.07, 0.07, 0.22, 14)
            : new THREE.TorusGeometry(0.12, 0.035, 8, 20);
      const o = new THREE.InstancedMesh(g, mat[k], Math.floor(nb / 6));
      o.frustumCulled = false;
      o.visible = false;
      S.add(o);
      o.userData = Array.from({ length: o.count }, () => {
        const a = Math.random() * 6.283,
          u = Math.random();
        return {
          p: [(Math.random() - 0.5) * 3, 1 + Math.random() * 6, 1],
          v: [Math.cos(a) * (3 + 6 * u), 2 + Math.random() * 7, 3 + Math.random() * 10],
          r: [Math.random() * 9, Math.random() * 9],
        };
      });
      return o;
    });
  const tmp = new THREE.Object3D(),
    tc = new THREE.Color();
  const spread = [
    [-0.9, -0.3, 2.2, 0.05, 0.35, -0.1],
    [1.5, -0.1, 3.2, 0.1, -0.4, 0.12],
    [-1.7, 0.1, 3.6, -0.1, 0.45, 0.08],
    [1.2, 0.6, 4.2, 0.12, -0.35, -0.09],
    [-0.7, 0.75, 2.6, -0.2, 0.3, 0.1],
  ];

  let aT = 0,
    aB = 0.6,
    burst = -99,
    fixAt = -99,
    dead = 0,
    t = 0,
    pt = { x: 0, y: 0 },
    ptS = { x: 0, y: 0 },
    p = 0,
    lastDraw = -1,
    vw = 1,
    vh = 1,
    exploS = 0,
    res = lite ? 0.5 : 1,
    tired = false,
    blinkAt = -99,
    blinkFor = 1,
    slow = 0,
    prev = 0,
    focus = -1,
    downT = 0,
    n0 = 0,
    nt = 0,
    spin = 0,
    spinS = 0,
    armAt = -9,
    hand = null;
  const ejected = drives.map(() => 0),
    ejectS = drives.map(() => 0),
    rc = new THREE.Raycaster(),
    vec = new THREE.Vector3();
  const aimRay = (nx, ny) => rc.setFromCamera({ x: nx, y: ny }, cam);
  /* cabo mais perto do dedo, medido na tela */
  const nearCable = (nx, ny) => {
    let best = null,
      bd = small ? 34 : 22;
    cables.list.forEach((c) =>
      c.pts.forEach((q, k) => {
        if (k < 2) return;
        vec.copy(q);
        net.localToWorld(vec).project(cam);
        const d = Math.hypot(((vec.x - nx) * vw) / 2, ((vec.y - ny) * vh) / 2) - (k > 9 ? 8 : 0);
        if (d < bd) {
          bd = d;
          best = c;
        }
      }),
    );
    return best;
  };
  const cablePoint = (nx, ny) => {
    aimRay(nx, ny);
    vec.set(0, 0, fz + 0.45);
    net.localToWorld(vec);
    const o = rc.ray.origin,
      d = rc.ray.direction,
      k = (vec.z - o.z) / d.z,
      p = new THREE.Vector3(o.x + d.x * k, o.y + d.y * k, vec.z);
    return net.worldToLocal(p);
  };
  /* quadros da camera: alvo y, meia largura, meia altura, azimute, elevacao, modulo, explosao */
  const K = [
    { y: 5.0, x: -0.1, hw: 3.3, hh: 5.5, az: -0.42, el: 0.13 },
{ y: 6.15, x: 0.15, hw: 3.15, hh: 2.1, az: 0.3, el: 0.08, m: "net" },
    { y: 6.4, x: 0.15, hw: 3.15, hh: 1.8, az: -0.36, el: 0.12, m: "net" },
    { y: 3.1, x: -0.1, hw: 3.15, hh: 1.8, az: 0.3, el: 0.13, m: "hom" },
    { y: 5.0, x: -0.1, hw: 3.15, hh: 1.8, az: 0.27, el: 0.1, m: "noc" },
    { y: 5.0, x: -0.1, hw: 3.3, hh: 5.5, az: 0.4, el: 0.12 },
    { y: 5.0, x: -0.1, hw: 3.3, hh: 5.5, az: 0.4, el: 0.12 },
    { y: 5.0, x: -0.1, hw: 3.3, hh: 5.5, az: 0.4, el: 0.12 },
    { y: 5.0, x: -0.1, hw: 3.3, hh: 5.5, az: 0.4, el: 0.12 },
    { y: 5.0, x: -0.1, hw: 3.3, hh: 5.5, az: 0.4, el: 0.12 },
  ];
  const kv = (k, n) => K[k][n] || 0;
  const api = {
    setProgress(v) {
      if (Math.round(v) !== Math.round(p)) spin = 0;
      p = v;
      nt += (n0 - nt) * (reduced ? 1 : 0.09);
    },
    pointer(x, y) {
      pt.x = x;
      pt.y = y;
    },
    blow() {
      burst = t;
      fixAt = 1e9;
    },
    fix() {
      fixAt = t;
    },
    drop() {
      down = 3 + Math.floor(Math.random() * 12);
      downT = t;
      return down;
    },
    restore() {
      down = -1;
    },
    blink() {
      blinkAt = t;
      blinkFor = 1.4;
    },
    cables,
    /* avaliacao de software: n lampadas acesas, as de bad em vermelho */
    lamps(v) {
      show = v;
    },
    light(v) {
      n0 = v;
    },
    get tired() {
      return tired;
    },
    get night() {
      return nt;
    },
    turn(v) {
      spin = v;
    },
    /* o que esta debaixo do ponteiro */
    pick(nx, ny) {
      aimRay(nx, ny);
      rack.updateMatrixWorld();
      for (const h of rc.intersectObjects(picks, false)) {
        const { k, i } = h.object.userData;
        if (k === "cable") {
          const c = nearCable(nx, ny);
          if (c) return { k, c };
          continue;
        }
        if (k === "lamp") {
          const q = h.object.worldToLocal(h.point.clone()),
            col = Math.round((q.x + 2.02) / 0.311),
            row = Math.round((0.35 - q.y) / 0.35);
          return { k, i: clamp(row, 0, 2) * 14 + clamp(col, 0, 13) };
        }
        return { k, i };
      }
      return null;
    },
    press(h) {
      hand = { ...h, moved: 0, wasOut: h.c && h.c.state !== "in" };
      if (h.k === "cable") cables.grab(h.c);
    },
    drag(nx, ny, dx) {
      if (!hand) return;
      hand.moved += Math.abs(dx);
      if (hand.k === "cable") {
        const q = cablePoint(nx, ny);
        cables.move(q.x, q.y);
      } else if (hand.k === "light") n0 = clamp(n0 - dx / 170);
      else if (hand.k === "spin" || hand.k === "body") spin = clamp(spin - dx / 260, -1.15, 1.15);
    },
    /* solta: se quase nao mexeu, vale como toque. devolve o que foi tocado */
    drop1() {
      const h = hand;
      hand = null;
      if (!h) return null;
      if (h.k === "cable") {
        if (h.moved < 5) {
          cables.drop();
          h.wasOut ? cables.plug(h.c) : cables.pull(h.c);
        } else cables.release();
        return h;
      }
      if (h.moved > 5) return null;
      if (h.k === "light") n0 = n0 > 0.5 ? 0 : 1;
      if (h.k === "spin") spin = Math.abs(spin) > 0.2 ? 0 : 0.8;
      if (h.k === "lamp") flip.has(h.i) ? flip.delete(h.i) : flip.add(h.i);
      if (h.k === "drive") ejected[h.i] = ejected[h.i] ? 0 : 1;
      if (h.k === "arm") armAt = t;
      return h;
    },
    area(a, b) {
      aT = a;
      aB = b;
    },
    resize(w, h) {
      vw = w;
      vh = h;
      R.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.8 : 2) * res);
      R.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    },
    refont() {
      const [c, x, tx] = ups.userData.plate;
      x.clearRect(0, 0, c.width, c.height);
      x.fillText("BERTOLDI", 6, 92);
      tx.needsUpdate = true;
      redraw();
    },
    render(now) {
      /* aparelho lento: baixa a resolucao em vez de travar */
      const dt = now - prev;
      prev = now;
      if (dt > 0 && dt < 0.4 && !reduced) {
        slow = Math.max(0, slow + (dt > 0.034 ? dt : -0.6 * dt));
        if (slow > 1.4 && res > 0.55) {
          res -= 0.15;
          slow = 0;
          api.resize(vw, vh);
        } else if (slow > 3) tired = true;
      }
      t = now;
      const i = Math.min(K.length - 2, Math.floor(p)),
        f = ss(clamp((p - i - 0.18) / 0.64)),
        g = (n) => lerp(kv(i, n), kv(i + 1, n), f);
      ptS.x += (pt.x - ptS.x) * 0.07;
      ptS.y += (pt.y - ptS.y) * 0.07;
      const wide = vw / vh > 1,
        pw = wide ? 0.5 : 0.94,
        ph = wide ? 0.86 : Math.max(0.25, (aB - aT) * 0.9),
        cx = wide ? 0.735 : 0.5,
        cy = wide ? 0.52 : (aT + aB) / 2,
        tn = Math.tan((cam.fov * Math.PI) / 360);
      spinS += (spin - spinS) * 0.12;
      const dist = Math.max(g("hh") / tn / ph, g("hw") / (tn * cam.aspect) / pw) + 1.6,
        az = g("az") + spinS + ptS.x * 0.13,
        elv = g("el") - ptS.y * 0.05,
        tx = g("x"),
        ty = g("y"),
        tz = g("z") || 0;
      cam.position.set(
        tx + Math.sin(az) * Math.cos(elv) * dist,
        ty + Math.sin(elv) * dist,
        tz + Math.cos(az) * Math.cos(elv) * dist,
      );
      cam.lookAt(tx, ty, tz);
      key.intensity = lerp(2.1, 0.05, nt);
      rim.intensity = lerp(1.3, 0.55, nt);
      S.environmentIntensity = lerp(0.62, 0.075, nt);
      lamp.intensity = nt * 16;
      lamp.position.set(-0.35, 5.4, F + 2.1);
      warm.intensity = nt * 7;
      warm.position.set(0, 3.2, F + 1.5);
      floor.material.opacity = lerp(0.22, 0, nt);
      cam.setViewOffset(vw, vh, (0.5 - cx) * vw, (0.5 - cy) * vh, vw, vh);
      /* explosao */
      const bt = t - burst,
        rt = t - fixAt,
        held = rt < 0;
      dead += ((held && bt >= 0 && fixAt > 1e8 ? 1 : 0) - dead) * 0.2;
      exploS = g("ex");
      mods.forEach((m, k) => {
        const s = spread[k],
          u = m.userData;
        let b = 0;
        if (rt < 2.2) {
          const out = 1 - Math.pow(1 - clamp(bt / 0.55), 4),
            bk = clamp((rt - k * 0.16) / 0.7);
          b = out * (1.12 + 0.05 * Math.sin(t * 0.9 + k * 1.7)) * (1 - (bk <= 0 ? 0 : backOut(bk)));
        }
        const pull =
          (kv(i, "m") === u.name || K[i].m === u.name ? 1 - f : 0) + (K[i + 1].m === u.name ? f : 0);
        const fc = exploS * (focus === k ? 1 : 0);
        u.pull += (fc - u.pull) * 0.12;
        m.position.set(
          s[0] * b,
          u.y0 + s[1] * 1.4 * b + exploS * (k - 2) * 0.62,
          s[2] * b + pull * 1.15 + u.pull * 1.5,
        );
        m.rotation.set(
          s[3] * b * 2 + Math.sin(t * 0.7 + k) * 0.07 * b,
          s[4] * b * 1.6 + Math.sin(t * 0.5 + k * 2) * 0.1 * b,
          s[5] * b * 2,
        );
      });
      const pop = rt < 2.4 ? (1 - Math.pow(1 - clamp(bt / 0.5), 4)) * (1 - ss(clamp((rt - 0.85) / 0.6))) : 0;
      frame.scale.y = 1 + exploS * 0.0;
      frame.children[4].position.y = H + 0.3 + pop * 1.5 + exploS * 2.35;
      arm.position.y = H + 0.44 + pop * 1.5 + exploS * 2.35;
      frame.children[5].position.y = 0.22 - exploS * 0;
      for (let q = 0; q < 4; q++) {
        frame.children[q].scale.y = 1 + exploS * 0.33;
        frame.children[q].position.y = (H / 2) * (1 + exploS * 0.33) + 0.2;
      }
      frame.children[10].visible = exploS < 0.05;
      if (exploS) mods.forEach((m, k) => (m.position.y += exploS * 1.0));
      const bv = rt < 1.1,
        suck = 1 - ss(clamp(rt / 1)),
        T0 = 1.15 * (1 - Math.exp(-bt * 2.1)) + (held ? bt * 0.012 : 0);
      bits.forEach((o) => {
        o.visible = bv;
        if (bv) {
          o.userData.forEach((d, n) => {
            const T = T0 * suck;
            tmp.position.set(
              d.p[0] + d.v[0] * T * 0.8,
              d.p[1] + (d.v[1] - 5) * T * 0.95,
              d.p[2] + d.v[2] * T * 0.8,
            );
            tmp.rotation.set(d.r[0] * (T + bt * 0.06), d.r[1] * (T + bt * 0.05), 0);
            tmp.scale.setScalar(Math.max(0.001, Math.min(1, suck * 3)));
            tmp.updateMatrix();
            o.setMatrixAt(n, tmp.matrix);
          });
          o.instanceMatrix.needsUpdate = true;
        }
      });
      rack.position.x = bt > 0 && bt < 0.5 ? Math.sin(bt * 70) * 0.05 * (1 - bt * 2) : 0;
      const out = t - blinkAt < blinkFor;
      cables.update(dt > 0 ? dt : 0, t);
      const lost = cables.lost;
      setLit(out ? 0 : p < 0.9 ? (dead > 0.3 ? 0 : clamp((rt - 0.9) / 1.1) * 42) : p < 2.15 ? 42 : clamp((p - 2.4) / 0.5) * 42);
      drives.forEach((d, n) => {
        const c = (t * 1.4 - n * 0.42) % 3.4;
        ejectS[n] += (ejected[n] - ejectS[n]) * 0.16;
        d.position.z = fz - 0.02 + ejectS[n] * 0.62 + (c > 0 && c < 1 ? Math.sin(c * Math.PI) * 0.07 : 0) * (1 - ejectS[n]);
      });
      kn[0].rotation.y = lerp(-2.1, 2.1, nt);
      kn[1].rotation.y = spinS * 2;
      for (let n = 0; n < 16; n++) {
        const on = Math.sin(t * (5 + (n % 5)) + n * 2.3) > -0.2;
        ledM.setColorAt(
          n,
          tc.set(
            out || dead > 0.4 || lost.some((c) => c.home === n) || (down > 0 && n === down) ? 0xff3a1f : on ? 0x4dff9e : 0x1b3a2a,
          ),
        );
      }
      ledM.instanceColor.needsUpdate = true;
      const bad = lost.length || down > 0 || out || dead > 0.4;
      alarm.material.color.set(bad ? 0xff3a1f : 0x2bd67b);
      alarm.material.emissive.copy(alarm.material.color);
      alarm.material.emissiveIntensity = bad ? 1.3 + Math.sin(t * 12) : 0.9;
      if (reduced || t - lastDraw > (small ? 0.09 : 0.05) || t < lastDraw) {
        allDown = dead > 0.4 || out;
        drawNoc(t);
        lastDraw = t;
      }
      const idle = Math.sin(t * 0.7) * 0.12;
      const wave = clamp(1 - (t - armAt) / 1.6) * Math.sin((t - armAt) * 11);
      yaw.rotation.y += (ptS.x * 1.0 - 0.35 + Math.sin(t * 0.45) * 0.22 - yaw.rotation.y) * 0.08;
      sh.rotation.x = -0.42 + idle * 0.35 + pop * -0.4;
      el.rotation.x = 1.28 - ptS.y * 0.16 + idle * 0.5 + pop * 0.9;
      wr.rotation.x = -0.78 + wave * 0.5 + ptS.y * 0.35 - idle * 0.6 + dead * 0.7;
      iris.material.emissiveIntensity = (0.8 + nt * 1.6) * (1 - dead);
      head.rotation.z = Math.sin(t * 0.9) * 0.13;
      const bl = t % 4.3;
      iris.scale.y = bl < 0.14 ? 0.12 : 1;
      R.render(S, cam);
    },
  };
  return api;
}
