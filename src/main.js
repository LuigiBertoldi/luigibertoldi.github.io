import { createScene } from "./dc.js";
import { sound } from "./sound.js";
import { T } from "./texts.js";
import { botDemo, netDemo, psDemo, portalDemo, stopDemos } from "./demos.js";
import chamadosFile from "./fig/chamados.webp";
import siteFile from "./fig/site.webp";

/* trecho do script publicado, mostrado antes da simulacao */
const PS = `Invoke-Passo 'Bloquear entrada' {
  Update-MgUser -UserId $conta.Id \`
    -AccountEnabled:$false
}

# Vem depois do bloqueio. Antes,
# a pessoa conseguiria entrar de novo.
Invoke-Passo 'Encerrar sessões' {
  $null = Revoke-MgUserSignInSession \`
    -UserId $conta.Id
}`;
const chamados = "assets/" + chamadosFile.replace("./", ""),
  site = "assets/" + siteFile.replace("./", "");
/* ordem dos projetos na pagina */
const SHOW = [1, 2, 3, 0, 4];
/* ninguem pode colocar este site dentro de outra pagina para enganar quem clica */
if (top !== self) document.documentElement.style.display = "none";
const $ = (s, e = document) => e.querySelector(s),
  $$ = (s, e = document) => [...e.querySelectorAll(s)];
const el = (t, c, x) => {
  const e = document.createElement(t);
  if (c) e.className = c;
  if (x != null) e.textContent = x;
  return e;
};
const red = matchMedia("(prefers-reduced-motion:reduce)").matches,
  small = Math.min(innerWidth, innerHeight) < 700;
let L = "pt";
try {
  const q = new URLSearchParams(location.search).get("l");
  /* link com idioma, escolha anterior, idioma do navegador e, por fim, inglês */
  const nav = (navigator.languages || [navigator.language]).map((x) => x.slice(0, 2)).find((x) => T[x]);
  L = q && T[q] ? q : localStorage.getItem("lb-l") || nav || "en";
} catch (e) {}
if (!T[L]) L = "pt";
let scene = null;

function menu(v) {
  $("#nav").classList.toggle("on", v);
  $("#mb").setAttribute("aria-expanded", v);
}
/* passos do caso ao longo de um cabo: + deu certo, - falhou */
const steps = (list) =>
  list.flat().map((z) => el("li", z[0] === "-" ? "z" : "", z.replace(/^[+-]/, "")));
function figure(n, d) {
  const f = el("figure"),
    pic = (src, h) => {
      const m = el("img");
      Object.assign(m, { src, width: 1100, height: h, alt: "", loading: "lazy", decoding: "async" });
      return m;
    };
  if (n === 0) f.append(botDemo(L));
  else if (n === 1) f.append(netDemo(L));
  else if (n === 2) f.append(psDemo(L, PS));
  else if (n === 3) f.append(portalDemo(L, pic(chamados, 637), d.pj[3][4], d.pj[3][0]));
  else f.append(pic(site, 688));
  return f;
}
function project(n, d) {
  const c = d.pj[n],
    a = el("article"),
    b = el("div"),
    u = el("ul");
  u.append(...c[5].map((x) => el("li", "", x)));
  b.append(el("h3", "", c[0]), el("p", "", c[1]), u, el("p", "tl", c[2]));
  [
    [c[4], d.demo],
    [c[3], d.code],
  ].forEach(([h, x]) => {
    if (!h) return;
    const k = el("a", "lk", x);
    k.href = h;
    k.target = "_blank";
    k.rel = "noopener";
    b.append(k);
  });
  a.append(figure(n, d), b);
  return a;
}
function job(j, d) {
  const a = el("article"),
    b = el("div");
  b.append(el("h3", "", j[0]), el("p", "co", j[1]), el("p", "jd", j[3]));
  if (j[4]) {
    const q = el("dl"),
      k = el("details");
    k.open = innerWidth > innerHeight;
    j[4].forEach((z) => {
      const r = el("div");
      r.append(el("dt", "", z[0]), el("dd", "", z[1]));
      q.append(r);
    });
    k.append(el("summary", "", d.more), q);
    b.append(k);
  }
  a.append(el("p", "when", j[2]), b);
  return a;
}
function text(l) {
  L = l;
  document.documentElement.lang = l === "pt" ? "pt-BR" : l;
  const d = T[l];
  stopDemos();
  $$("[data-t]").forEach((e) => (e.textContent = d[e.dataset.t] ?? ""));
  if (matchMedia("(pointer: coarse)").matches) $(".hint").textContent = d.hint2;
  $$("[data-c]").forEach((s) => {
    const n = +s.dataset.c,
      c = d.cases[n];
    $("h2", s).textContent = c[0];
    $(".p1", s).textContent = c[1] + " " + c[2];
    $(".p2", s).textContent = c[3];
    $(".cb", s).replaceChildren(...steps(d.flow[n]));
    $(".res2", s).textContent = c[4];
    $(".tl", s).textContent = d.ct_tools[n];
  });
  $("#jobs").replaceChildren(...d.jobs.map((j) => job(j, d)));
  $("#cl").replaceChildren(...SHOW.map((n) => project(n, d)));
  $("#skills").replaceChildren(
    ...d.skills.map((s) => {
      const r = el("div");
      r.append(el("h3", "", s[0]), el("p", "", s[1]));
      return r;
    }),
  );
  $("#spec").replaceChildren(
    ...d.spec.map(([k, v]) => {
      const r = el("div");
      r.append(el("dt", "", k), el("dd", "", v));
      return r;
    }),
  );
  $("#langs").textContent = d.langs.map((x) => `${x[0]} (${x[1]})`).join(", ") + ".";
  $("#nav").replaceChildren(
    ...[
      ["sup", 0],
      ["ex", 2],
      ["pj", 1],
      ["ab", 3],
      ["ct", 4],
    ].map(([id, n]) => {
      const a = el("a", "", d.nav[n]);
      a.href = "#" + id;
      a.onclick = () => menu(false);
      return a;
    }),
  );
  $("#mb").setAttribute("aria-label", d.menu);
  [["#lt", d.light], ["#sd", d.sound]].forEach(([s, x]) => {
    $(s).setAttribute("aria-label", x);
    $(s).title = x;
  });
  $("#sp").textContent = d.dn_h.replace("\n", " ");
  $("#map").setAttribute("aria-label", d.map);
  $("#map").replaceChildren(
    ...["top", "sup", "acc", "hom", "noc", "ct"].map((id, i) => {
      const a = el("a");
      a.href = "#" + id;
      a.append(el("span", "", i === 0 ? "Luigi Bertoldi" : i === 5 ? d.nav[4] : d.cases[[3, 0, 2, 1][i - 1]][0]));
      return a;
    }),
  );
  signs();
  $$("[data-cv]").forEach((a) => (a.href = `cv/luigi-bertoldi-${l}.pdf`));
  $$(".lang [data-l]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.l === l));
  Object.keys(runs).forEach(idle);
  measure();
  try {
    localStorage.setItem("lb-l", l);
  } catch (e) {}
}

/* abertura: tudo cai, o visitante chama, a luz volta modulo por modulo */
const bd = document.body.classList,
  stage = $("#stage"),
  cv = $("#c"),
  secs = $$(".ch");
let st = "up",
  vh = innerHeight,
  vw = innerWidth,
  tall = vw <= vh,
  tops = [],
  p = 0;
const RED = "#ff1206",
  WHITE = "#cddbe6",
  AMBER = "#ffa31a",
  GREEN = "#3dff9a";
/* o que cada letreiro do corredor diz agora */
function signs(o) {
  if (!scene) return;
  const d = T[L].pn,
    P = scene.panels;
  st === "fail"
    ? P.top.say(T[L].dn_h.toUpperCase().split("\n"), RED, { ...o, glitch: red ? 0 : 1 })
    : P.top.say(d.up, WHITE, o);
  if (st === "fail") P.sup.say([d.off], RED, o);
  else if (!busy.sup) P.sup.say(d.sup, AMBER, o);
  if (!busy.acc) P.acc.say(d.acc, GREEN, o);
  P.end.say(d.end, WHITE, o);
  scene.wall.words(d.wall);
}
function fail() {
  if (!scene || st === "fail") return;
  st = "fail";
  bd.remove("done");
  bd.add("fail");
  scene.blow();
  sound.crash();
  signs({ now: true });
  measure();
}
function fix(self) {
  if (st !== "fail") return;
  st = "up";
  scene.fix();
  signs();
  bd.remove("fail");
  bd.add("done");
  measure();
  if (!self) $("#h1").focus({ preventScroll: true });
}
$("#call").onclick = () => fix();
$("#mb").onclick = () => menu(!$("#nav").classList.contains("on"));
addEventListener("keydown", (e) => e.key === "Escape" && menu(false));
addEventListener("scroll", () => menu(false), { passive: true });

/* cada caso muda o corredor de verdade: luz, porta, rack e tela */
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
const step = (id, n) =>
  $$(`#${id} .cb li`).forEach((x, i) => x.classList.toggle("wait", n != null && i > n));
const tell = (id, k, v) => ($(`#${id} .say`).textContent = T[L].run[id][k].replace("{}", v));
const busy = {};
function idle(id) {
  const b = $(`#${id} .go1`);
  b.textContent = T[L].run[id][0];
  if (!busy[id]) {
    tell(id, 1);
    step(id, null);
  }
}
const num = (s) => s.toLocaleString(L === "pt" ? "pt-BR" : L, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const runs = {
  /* a troca de verdade levou cerca de 10 segundos; aqui tambem leva */
  async sup() {
    const P = scene.panels.sup,
      t1 = performance.now();
    scene.link(false);
    sound.crash();
    step("sup", 1);
    for (;;) {
      const s = (performance.now() - t1) / 1000;
      if (s >= 10) break;
      tell("sup", 2, num(s));
      P.say([T[L].pn.off, num(s) + " S"], RED, { now: true, bar: s / 10 });
      await wait(100);
    }
    scene.backup();
    P.say(T[L].pn.sup2.map((x) => x.replace("{}", num(10))), "#4aa3ff");
    step("sup", 3);
    tell("sup", 3, num(10));
    await wait(7000);
    scene.link(true);
  },
  async acc() {
    tell("acc", 2);
    for (let k = 0; k < 3; k++) {
      step("acc", k);
      if (k === 1) {
        scene.door(false);
        scene.panels.acc.say(T[L].pn.acc2, RED);
        sound.clunk(1);
      }
      await wait(900);
    }
    step("acc", 3);
    tell("acc", 3);
    await wait(5200);
    scene.door(true);
  },
  async hom() {
    const bad = [16, 30];
    step("hom", 1);
    for (let n = 0; n <= 42; n++) {
      scene.scan({ n, bad });
      tell("hom", 2, n);
      if (n) sound.tick(bad.includes(n - 1));
      if (n === 17) step("hom", 2);
      if (n === 31) step("hom", 3);
      await wait(n === 17 || n === 31 ? 700 : 70);
    }
    step("hom", 4);
    tell("hom", 3);
    await wait(6000);
    scene.scan(null);
  },
  async noc() {
    scene.wall.drop(8);
    sound.tick(true);
    tell("noc", 2);
    for (let k = 0; k < 4; k++) {
      step("noc", k);
      await wait(800);
    }
    await wait(1600);
    scene.wall.drop(-1);
    sound.tick(false);
    tell("noc", 3);
    await wait(4200);
  },
};
Object.keys(runs).forEach((id) => {
  $(`#${id} .go1`).onclick = async (e) => {
    if (busy[id] || !scene) return;
    busy[id] = true;
    const b = e.currentTarget;
    b.setAttribute("aria-disabled", "true");
    await runs[id]();
    busy[id] = false;
    b.removeAttribute("aria-disabled");
    idle(id);
    signs();
  };
});
$("#lt").onclick = () => {
  if (!scene || st === "fail") return;
  scene.light(scene.dark);
  sound.clunk(scene.dark ? 0.6 : 1);
  $("#lt").setAttribute("aria-pressed", scene.dark);
};
$("#sd").onclick = () => $("#sd").setAttribute("aria-pressed", sound.toggle());
$$(".lang [data-l]").forEach((b) => (b.onclick = () => text(b.dataset.l)));

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
function measure() {
  vh = innerHeight;
  vw = innerWidth;
  tall = vw <= vh;
  tops = secs.map((s) => [s.offsetTop, s.offsetHeight]);
  const w = stage.clientWidth,
    h = stage.clientHeight;
  if (scene && (w !== measure.w || h !== measure.h)) scene.resize((measure.w = w), (measure.h = h));
}
/* cada parte segura a sua pose; a camera so anda na passagem de uma para a outra */
function progress() {
  const at = tall ? 0.7 : 0.55,
    span = (tall ? 0.7 : 0.95) * vh;
  let v = 0;
  for (let i = 1; i < tops.length; i++) v += cl((scrollY + vh * at - tops[i][0]) / span + 0.5);
  return v;
}
let onLight = null;
function paint() {
  p = progress();
  if (st === "fail" && scrollY > vh * 0.3) fix(true);
  scene && scene.setProgress(p);
  const top = secs.findIndex((s, i) => tops[i] && scrollY + 40 < tops[i][0] + tops[i][1]),
    light = top >= 0 && secs[top].classList.contains("solid"),
    k = light + "" + top;
  if (k === onLight) return;
  onLight = k;
  bd.toggle("paper", light);
  bd.toggle("last", top === secs.length - 1);
  const id = secs[top] && secs[top].id;
  $$("#map a").forEach((a) => a.toggleAttribute("aria-current", a.hash === "#" + id));
}
let shown = true;
function loop(ms) {
  requestAnimationFrame(loop);
  paint();
  const covered = secs.some((s, n) => {
    if (!s.classList.contains("solid")) return false;
    const next = secs[n + 1].classList.contains("solid") ? vh : 0;
    return scrollY >= tops[n][0] && scrollY + vh <= tops[n][0] + tops[n][1] + next;
  });
  /* leve ou lento demais: desenha menos vezes, para a pagina nunca travar */
  if (!scene || covered || !shown || (ms - last3d < (scene.tired ? 90 : 0))) return;
  last3d = ms;
  scene.render(ms / 1000);
}
addEventListener("visibilitychange", () => (shown = !document.hidden));
addEventListener("resize", measure);
addEventListener(
  "pointermove",
  (e) => {
    if (!scene) return;
    scene.moved = true;
    scene.pointer((e.clientX / vw) * 2 - 1, (e.clientY / vh) * 2 - 1);
  },
  { passive: true },
);
/* sem placa de video (maquina virtual, acesso remoto): 3D mais leve e com poucos quadros */
const probe = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true }),
  chip = probe && probe.getExtension("WEBGL_debug_renderer_info"),
  soft = !probe || /swiftshader|llvmpipe|basic render/i.test(chip ? probe.getParameter(chip.UNMASKED_RENDERER_WEBGL) : ""),
  lite = soft && !new URLSearchParams(location.search).has("3d");
probe?.getExtension("WEBGL_lose_context")?.loseContext();
let last3d = -1e9;
if (lite || !("DecompressionStream" in window)) bd.add("no3d", "still");
else
  try {
    scene = createScene(cv, { reduced: red, small, fixed: soft });
  } catch (e) {
    bd.add("no3d", "still");
  }
text(L);
paint();
const intro = scene && !location.hash;
if (scene) {
  scene.onBay = () => sound.clunk(0.35);
  Promise.all([scene.ready, document.fonts ? document.fonts.load('800 40px "Archivo Variable"').catch(() => {}) : 0])
    .then(() => {
      scene.refont();
      measure();
      if (intro && scrollY < 40) fail();
      else scene.now1();
      signs({ now: true });
      bd.add("ready");
      requestAnimationFrame(loop);
    })
    .catch(() => {
      scene = null;
      bd.add("no3d", "still");
      bd.remove("fail");
      requestAnimationFrame(loop);
    });
} else requestAnimationFrame(loop);
new ResizeObserver(measure).observe(document.body);
