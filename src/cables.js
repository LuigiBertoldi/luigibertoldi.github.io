// Cabos de rede que da para puxar: cada um tem uma ponta fixa em cima e uma solta embaixo.
import * as THREE from "three";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const COLORS = ["orange", "white", "green", "blue", "yellow", "orange", "", "green", "white", "orange", "green", "", "yellow", "white", "blue", "orange"];
/* porta de baixo de cada cabo; 6 e 11 ficam livres */
const PORT = [0, 2, 1, 5, 3, 4, 0, 7, 9, 8, 10, 0, 13, 12, 14, 15];
const TOP = 0.52,
  LOW = -0.52,
  px = (j) => -1.95 + j * 0.26;

export function createCables(net, mat, fz, box, { small, reduced }) {
  const root = new THREE.Group();
  net.add(root);
  const plugG = box(0.15, 0.14, 0.2, 0.015),
    bootG = new THREE.CylinderGeometry(0.058, 0.088, 0.17, 14),
    tab = box(0.07, 0.03, 0.16, 0.01);
  const end = (m) => {
    const g = new THREE.Group();
    [
      [plugG, mat.clear, 0, 0.09],
      [tab, mat.clear, 0.085, 0.13],
      [bootG, m, 0, 0.22],
    ].forEach(([geo, mm, y, z], i) => {
      const o = new THREE.Mesh(geo, mm);
      o.position.set(0, y, z);
      if (i === 2) o.rotation.x = Math.PI / 2;
      o.castShadow = o.receiveShadow = true;
      g.add(o);
    });
    root.add(g);
    return g;
  };
  const list = [];
  COLORS.forEach((name, i) => {
    if (!name) return;
    const c = {
      i,
      mat: mat[name],
      home: PORT[i],
      port: PORT[i],
      state: "in",
      a: V(px(i), TOP, fz),
      b: V(px(PORT[i]), LOW, fz),
      vel: V(0, 0, 0),
      to: V(px(PORT[i]), LOW, fz),
      h: 0,
      m1: V(0, 0, 0),
      m2: V(0, 0, 0),
      v1: V(0, 0, 0),
      v2: V(0, 0, 0),
      out: 0.55 + (i % 4) * 0.13,
      jit: 0.05 * ((i % 3) - 1),
      live: true,
      pts: [],
    };
    c.tube = new THREE.Mesh(new THREE.BufferGeometry(), c.mat);
    c.tube.castShadow = c.tube.receiveShadow = true;
    root.add(c.tube);
    end(c.mat).position.copy(c.a);
    c.end = end(c.mat);
    mids(c, true);
    list.push(c);
  });

  /* os dois pontos do meio: seguem as pontas com atraso, por isso o cabo balanca */
  function mids(c, snap, dt = 0) {
    const d = c.a.distanceTo(c.b),
      sag = Math.max(0, 1.5 - d) * 0.18 + c.h * 0.12;
    const goal = (k) =>
      V(
        THREE.MathUtils.lerp(c.a.x, c.b.x, k) + (k < 0.5 ? c.jit : 0),
        THREE.MathUtils.lerp(c.a.y, c.b.y, k) - sag + (c.state === "in" ? (k < 0.5 ? -0.03 : 0.03) + sag : 0),
        THREE.MathUtils.lerp(c.a.z, c.b.z, k) + c.out * (1 - c.h * 0.45),
      );
    let e = 0;
    [
      [c.m1, c.v1, 0.28],
      [c.m2, c.v2, 0.74],
    ].forEach(([m, v, k]) => {
      const g = goal(k);
      if (snap) return m.copy(g);
      v.addScaledVector(g.sub(m), 130 * dt).multiplyScalar(Math.exp(-7 * dt));
      m.addScaledVector(v, dt);
      e += v.lengthSq();
    });
    return e;
  }
  function draw(c) {
    const an = (c.h * Math.PI) / 2,
      dir = V(0, Math.sin(an), Math.cos(an));
    c.end.position.copy(c.b);
    c.end.rotation.x = -an;
    const curve = new THREE.CatmullRomCurve3([
      V(c.a.x, c.a.y, fz + 0.1),
      V(c.a.x, c.a.y - 0.02, fz + 0.36),
      c.m1.clone(),
      c.m2.clone(),
      c.b.clone().addScaledVector(dir, 0.4),
      c.b.clone().addScaledVector(dir, 0.24),
    ]);
    c.tube.geometry.dispose();
    c.tube.geometry = new THREE.TubeGeometry(curve, small ? 28 : 44, 0.048, small ? 8 : 12);
    c.pts = curve.getPoints(12);
  }
  const free = (j, me) => !list.some((c) => c !== me && c.state === "in" && c.port === j);
  const near = (c) => {
    let best = -1,
      bd = 0.36;
    for (let j = 0; j < 16; j++) {
      const d = Math.hypot(c.to.x - px(j), c.to.y - LOW);
      if (d < bd && free(j, c)) {
        bd = d;
        best = j;
      }
    }
    return best;
  };
  const wake = (c) => {
    c.live = true;
    c.still = 0;
  };
  let held = null;
  /* argola que mostra a porta onde o cabo entra */
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.16, 0.022, 10, 36),
    new THREE.MeshBasicMaterial({ color: 0xffb21a, toneMapped: false }),
  );
  ring.visible = false;
  root.add(ring);

  const api = {
    list,
    root,
    aim: -1,
    onPlug: null,
    get held() {
      return held;
    },
    get lost() {
      return list.filter((c) => c.state !== "in");
    },
    grab(c) {
      held = c;
      c.state = "held";
      c.to.copy(c.b);
      c.to.z = fz + 0.3;
      wake(c);
    },
    move(x, y) {
      if (!held) return;
      held.to.set(THREE.MathUtils.clamp(x, -2.9, 2.9), THREE.MathUtils.clamp(y, -2.4, 1.2), fz + 0.34);
      wake(held);
    },
    release() {
      if (!held) return;
      const c = held,
        j = near(c);
      held = null;
      j < 0 ? api.pull(c) : api.plug(c, j);
    },
    drop() {
      held = null;
    },
    pull(c) {
      c.state = "free";
      c.to.set(px(c.home) * 0.98, -1.12 - (c.i % 3) * 0.13, fz + 0.62 + (c.i % 2) * 0.12);
      wake(c);
    },
    plug(c, j = c.home) {
      if (!free(j, c)) j = free(c.home, c) ? c.home : [6, 11, ...Array(16).keys()].find((k) => free(k, c));
      c.state = "in";
      c.port = j;
      c.to.set(px(j), LOW, fz);
      wake(c);
      api.onPlug && api.onPlug(c, j);
    },
    reset() {
      list.forEach((c) => {
        c.state = "free";
      });
      const cb = api.onPlug;
      api.onPlug = null;
      list.forEach((c) => api.plug(c, c.home));
      api.onPlug = cb;
    },
    update(dt, t) {
      dt = Math.min(dt, 0.033);
      const j = held ? near(held) : api.aim;
      ring.visible = j >= 0;
      if (j >= 0) {
        ring.position.set(px(j), LOW, fz + 0.05);
        ring.scale.setScalar(1 + 0.14 * Math.sin(t * 7));
      }
      list.forEach((c) => {
        if (!c.live) return;
        const hang = c.state === "free" ? 1 : 0;
        if (reduced) {
          c.b.copy(c.to);
          c.h = hang;
          mids(c, true);
          draw(c);
          c.live = false;
          return;
        }
        const [k, f] = c.state === "held" ? [520, 34] : c.state === "in" ? [380, 30] : [70, 4.6];
        c.vel.addScaledVector(c.to.clone().sub(c.b), k * dt).multiplyScalar(Math.exp(-f * dt));
        c.b.addScaledVector(c.vel, dt);
        c.h += (hang - c.h) * Math.min(1, dt * 9);
        const e = mids(c, false, dt) + c.vel.lengthSq() + Math.abs(hang - c.h);
        draw(c);
        c.still = e < 0.0006 ? (c.still || 0) + 1 : 0;
        if (c.still > 12 && c.state !== "held") c.live = false;
      });
    },
  };
  return api;
}
