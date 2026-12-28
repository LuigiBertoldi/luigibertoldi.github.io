import { createScene } from "./scene.js";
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
  $("#lt").setAttribute("aria-label", d.light);
  $$("[data-cv]").forEach((a) => (a.href = `cv/luigi-bertoldi-${l}.pdf`));
  $$(".lang [data-l]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.l === l));
  Object.keys(runs).forEach(idle);
  measure();
  try {
    localStorage.setItem("lb-l", l);
  } catch (e) {}
}

/* abertura: tudo cai, o visitante chama, tudo volta */
const bd = document.body.classList,
  sp = $("#sp"),
  big = $("#big"),
  stage = $("#stage"),
  cv = $("#c"),
  secs = $$(".ch");
let st = "up",
  auto,
  t0 = null,
  vh = innerHeight,
  vw = innerWidth,
  tall = vw <= vh,
  tops = [],
  p = 0;
function fit() {
  sp.textContent = big.textContent = T[L].dn_h;
  if (st !== "fail") return;
  sp.style.fontSize = "100px";
  const s = Math.min(((tall ? vw - 40 : vw * 0.5) / sp.offsetWidth) * 100, vh * (tall ? 0.17 : 0.25));
  sp.style.fontSize = big.style.fontSize = s + "px";
  const r = sp.getBoundingClientRect(),
    q = stage.getBoundingClientRect();
  big.style.left = r.left + "px";
  big.style.top = r.top - q.top + "px";
}
function fail() {
  if (!scene || red || st === "fail") return;
  clearTimeout(auto);
  stage.style.setProperty("--fx", tall ? "50%" : "73%");
  stage.style.setProperty("--fy", tall ? "34%" : "52%");
  st = "fail";
  bd.remove("done");
  bd.add("fail");
  scene.blow();
  measure();
  auto = setTimeout(() => fix(true), 9000);
}
function fix(self) {
  if (st !== "fail") return;
  clearTimeout(auto);
  st = "up";
  scene.fix();
  bd.remove("fail");
  bd.add("done");
  measure();
  if (!self) $("#h1").focus({ preventScroll: true });
}
$("#call").onclick = () => fix();
$("#mb").onclick = () => menu(!$("#nav").classList.contains("on"));
addEventListener("keydown", (e) => e.key === "Escape" && menu(false));
addEventListener("scroll", () => menu(false), { passive: true });

/* cada caso roda no rack: os passos do texto acendem junto com as pecas */
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
const step = (id, n) =>
  $$(`#${id} .cb li`).forEach((x, i) => x.classList.toggle("wait", n != null && i > n));
const tell = (id, k, v) => ($(`#${id} .say`).textContent = T[L].run[id][k].replace("{}", v));
function idle(id) {
  const b = $(`#${id} .go1`);
  b.textContent = T[L].run[id][0];
  if (!busy[id]) {
    tell(id, 1);
    step(id, null);
  }
}
const num = (s) => s.toLocaleString(L === "pt" ? "pt-BR" : L, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const busy = {};
let won = null;
/* o cabo laranja do meio faz o papel do link principal */
const main1 = () => scene.cables.list.find((c) => c.i === 9);
const runs = {
  /* o link cai; quem visita religa o cabo, ou a reserva entra em 10 segundos */
  async sup() {
    const c = scene.cables,
      w = main1(),
      t1 = performance.now();
    c.pull(w);
    c.aim = 11;
    step("sup", 1);
    const took = await new Promise((ok) => {
      won = () => ok((performance.now() - t1) / 1000);
      const id = setInterval(() => {
        const s = (performance.now() - t1) / 1000;
        if (won && s < 10) return tell("sup", 2, num(s));
        clearInterval(id);
        ok(null);
      }, 100);
    });
    won = null;
    c.aim = -1;
    if (took == null) c.plug(w, 11);
    step("sup", 3);
    took == null ? tell("sup", 4) : tell("sup", 3, num(took));
    await wait(5200);
    c.plug(w, w.home);
  },
  async acc() {
    const c = scene.cables;
    tell("acc", 2);
    for (let k = 0; k < 3; k++) {
      step("acc", k);
      c.list.filter((x, i) => i % 3 === k).forEach((x) => c.pull(x));
      await wait(900);
    }
    step("acc", 3);
    tell("acc", 3);
    await wait(3400);
    c.reset();
  },
  async hom() {
    const bad = [16, 30];
    step("hom", 1);
    for (let n = 0; n <= 42; n++) {
      scene.lamps({ n, bad });
      tell("hom", 2, n);
      if (n === 17) step("hom", 2);
      if (n === 31) step("hom", 3);
      await wait(n === 17 || n === 31 ? 700 : 62);
    }
    step("hom", 4);
    tell("hom", 3);
    await wait(4800);
    scene.lamps(null);
  },
  async noc() {
    scene.drop();
    tell("noc", 2);
    for (let k = 0; k < 4; k++) {
      step("noc", k);
      await wait(700);
    }
    await wait(900);
    scene.restore();
    tell("noc", 3);
    await wait(3600);
  },
};
Object.keys(runs).forEach((id) => {
  $(`#${id} .go1`).onclick = async (e) => {
    if (busy[id] || !scene) return;
    busy[id] = true;
    e.currentTarget.setAttribute("aria-disabled", "true");
    const b = e.currentTarget;
    await runs[id]();
    busy[id] = false;
    b.removeAttribute("aria-disabled");
    idle(id);
  };
});

/* mao no rack: passa, clica e arrasta */
const tip = $("#tip"),
  norm = (e) => [(e.clientX / vw) * 2 - 1, 1 - (e.clientY / vh) * 2];
let drag = null,
  pointer = null;
function look(e) {
  const h = scene.pick(...norm(e));
  cv.style.cursor = h ? (h.k === "cable" || h.k === "body" ? "grab" : h.k === "light" || h.k === "spin" ? "ew-resize" : "pointer") : "";
  const x = h && h.k !== "body" && T[L].tip[h.k];
  tip.textContent = x || "";
  tip.classList.toggle("on", !!x);
  tip.style.transform = `translate(${Math.min(e.clientX + 16, vw - 210)}px,${e.clientY + 18}px)`;
}
cv.addEventListener("pointermove", (e) => {
  if (!scene) return;
  if (drag) {
    scene.drag(...norm(e), Math.abs(e.clientX - drag.x) > Math.abs(e.clientY - drag.y) ? e.clientX - drag.x : drag.k === "cable" ? e.clientY - drag.y : 0);
    drag.x = e.clientX;
    drag.y = e.clientY;
  } else if (e.pointerType === "mouse") pointer = e;
});
cv.addEventListener("pointerleave", () => {
  pointer = null;
  tip.classList.remove("on");
});
cv.addEventListener("pointerdown", (e) => {
  if (!scene || st === "fail" || e.button) return;
  const h = scene.pick(...norm(e));
  if (!h) return;
  drag = { k: h.k, x: e.clientX, y: e.clientY };
  cv.setPointerCapture(e.pointerId);
  cv.style.cursor = "grabbing";
  tip.classList.remove("on");
  scene.press(h);
});
const let1 = () => {
  if (!drag) return;
  drag = null;
  cv.style.cursor = "";
  const h = scene.drop1();
  if (!h) return;
  if (h.k === "power") scrollY < vh * 0.14 && !red ? fail() : scene.blink();
  if (h.k === "screen") $("#noc .go1").click();
};
cv.addEventListener("pointerup", let1);
cv.addEventListener("pointercancel", let1);
/* no celular, segurar um cabo ou botao nao pode rolar a pagina */
cv.addEventListener(
  "touchstart",
  (e) => {
    if (!scene || st === "fail") return;
    const h = scene.pick(...norm(e.touches[0]));
    if (h && (h.k === "cable" || h.k === "light" || h.k === "spin")) e.preventDefault();
  },
  { passive: false },
);
$("#lt").onclick = () => scene && scene.light(scene.night > 0.5 ? 0 : 1);

/* a luz da sala muda a pagina junto com o rack */
const DAY = { paper: [230, 233, 235], card: [255, 255, 255], line: [195, 201, 206] },
  NIGHT = { paper: [13, 17, 23], card: [27, 33, 42], line: [52, 61, 73] };
let shade = -1;
function theme() {
  const n = scene ? scene.night : 0;
  if (Math.abs(n - shade) < 0.004) return;
  shade = n;
  const rs = document.documentElement.style;
  for (const k in DAY)
    rs.setProperty("--" + k, `rgb(${DAY[k].map((v, i) => Math.round(v + (NIGHT[k][i] - v) * n))})`);
  document.documentElement.classList.toggle("night", n > 0.45);
  $("#lt").setAttribute("aria-pressed", n > 0.45);
}
$$(".lang [data-l]").forEach((b) => (b.onclick = () => text(b.dataset.l)));

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
function measure() {
  vh = innerHeight;
  vw = innerWidth;
  tall = vw <= vh;
  tops = secs.map((s) => [s.offsetTop, s.offsetHeight]);
  scene && scene.resize(stage.clientWidth, stage.clientHeight);
  fit();
}
/* cada parte segura a sua pose; a camera so anda na passagem de uma para a outra */
function progress() {
  const at = tall ? 0.78 : 0.62,
    span = (tall ? 0.5 : 0.75) * vh;
  let v = 0;
  for (let i = 1; i < tops.length; i++) v += cl((scrollY + vh * at - tops[i][0]) / span + 0.5);
  return v;
}
function paint() {
  p = progress();
  if (st === "fail" && scrollY > vh * 0.14) fix(true);
  const off = scrollY > 24;
  bd.toggle("off", off);
  $("#tx").style.opacity = tall ? 1 - cl(scrollY / (vh * 0.3)) : "";
  if (tall && scene) {
    const last = secs.length - 1,
      a = $("#tx").offsetTop,
      z = $("#ct > div").offsetTop - tops[last][0],
      w = p < 1 ? a + (vh * 0.54 - a) * p : p > last - 1 ? z : vh * 0.54;
    t0 = t0 == null ? w : t0 + (w - t0) * (p < 1 ? 0.2 : 1);
    scene.area(64 / vh, (t0 - 10) / vh);
  }
  scene && scene.setProgress(p);
  if (pointer && !drag) {
    look(pointer);
    pointer = null;
  }
  theme();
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
  if (!scene || covered || !shown || (ms - last3d < (lite ? 400 : scene.tired ? 90 : 0) && !drag)) return;
  last3d = ms;
  scene.render(red ? 8 : ms / 1000);
}
addEventListener("visibilitychange", () => (shown = !document.hidden));
addEventListener("resize", measure);
addEventListener(
  "pointermove",
  (e) => scene && scene.pointer((e.clientX / vw) * 2 - 1, (e.clientY / vh) * 2 - 1),
  { passive: true },
);
/* sem placa de video (maquina virtual, acesso remoto): 3D mais leve e com poucos quadros */
const probe = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true }),
  chip = probe && probe.getExtension("WEBGL_debug_renderer_info"),
  soft = !probe || /swiftshader|llvmpipe|basic render/i.test(chip ? probe.getParameter(chip.UNMASKED_RENDERER_WEBGL) : ""),
  lite = soft && !new URLSearchParams(location.search).has("3d");
probe?.getExtension("WEBGL_lose_context")?.loseContext();
let last3d = -1e9;
try {
  scene = createScene(cv, { reduced: red, small, lite });
} catch (e) {
  bd.add("no3d");
}
if (scene) scene.cables.onPlug = (c) => c.i === 9 && won && won();
text(L);
paint();
document.fonts &&
  document.fonts.ready.then(() => {
    scene && scene.refont();
    measure();
  });
new ResizeObserver(measure).observe(document.body);
const intro = scene && !red && !lite && scrollY < 40 && !location.hash;
requestAnimationFrame((ms) => {
  scene && scene.render(ms / 1000);
  bd.add("ready");
  if (intro)
    setTimeout(() => {
      if (scrollY < vh * 0.14) fail();
    }, 1100);
  loop(ms);
});
