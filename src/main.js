import { createScene } from "./scene.js";
import { T } from "./texts.js";
import painel from "./fig/painel.webp";
import chamados from "./fig/chamados.webp";
import site from "./fig/site.webp";

/* o que aparece ao lado de cada projeto: tela real ou trecho do codigo publicado */
const BOT = `⚠️ Calor em Blumenau: 34.1
⏰ Calor em Blumenau continua: 34.6
✅ Calor em Blumenau normalizou: 31.8`;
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
const FIG = [BOT, [painel, 1100, 619], PS, [chamados, 1100, 637], [site, 1100, 688]];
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
let scene = null,
  apState = "ok",
  rvState = "ok";

function menu(v) {
  $("#nav").classList.toggle("on", v);
  $("#mb").setAttribute("aria-expanded", v);
}
/* passos do caso ao longo de um cabo: + deu certo, - falhou */
const steps = (list) =>
  list.flat().map((z) => el("li", z[0] === "-" ? "z" : "", z.replace(/^[+-]/, "")));
function figure(n, d) {
  const f = el("figure"),
    g = FIG[n];
  if (n === 0) {
    const q = el("div", "msg");
    g.split("\n").forEach((z) => q.append(el("p", "", z)));
    f.append(q);
  } else if (typeof g === "string") {
    const q = el("pre");
    g.split("\n").forEach((z) => q.append(el(z.startsWith("#") ? "i" : "span", "", z), "\n"));
    f.append(q);
  } else {
    const m = el("img");
    [m.src, m.width, m.height] = g;
    m.alt = "";
    m.loading = "lazy";
    m.decoding = "async";
    f.append(m);
  }
  f.append(el("figcaption", "", d.figs[n] + "."));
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
  $$("[data-cv]").forEach((a) => (a.href = `cv/luigi-bertoldi-${l}.pdf`));
  $$(".lang [data-l]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.l === l));
  say();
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
  bd.remove("pre", "done");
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

/* os dois botoes que mexem no rack */
function say() {
  const d = T[L];
  $("#apmsg").textContent = d["ap_" + apState] + " " + d.sim;
  $("#rvmsg").textContent = d["rv_" + rvState] + " " + d.sim;
}
let apT, rvT;
$("#ap").onclick = () => {
  clearTimeout(apT);
  scene.drop();
  apState = "down";
  say();
  apT = setTimeout(() => {
    scene.restore();
    apState = "back";
    say();
  }, 3600);
};
$("#rv").onclick = () => {
  clearTimeout(rvT);
  scene.unplug(true);
  rvState = "down";
  say();
  rvT = setTimeout(() => {
    scene.unplug(false);
    rvState = "back";
    say();
  }, 3600);
};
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
  if (scene && !covered && shown) scene.render(red ? 8 : ms / 1000);
}
addEventListener("visibilitychange", () => (shown = !document.hidden));
addEventListener("resize", measure);
addEventListener(
  "pointermove",
  (e) => scene && scene.pointer((e.clientX / vw) * 2 - 1, (e.clientY / vh) * 2 - 1),
  { passive: true },
);
$(".hero").addEventListener("click", (e) => {
  if (e.target.closest("a,button")) return;
  scene && scene.hit((e.clientX / vw) * 2 - 1, 1 - (e.clientY / vh) * 2) && fail();
});
try {
  scene = createScene(cv, { reduced: red, small });
} catch (e) {
  bd.add("no3d");
}
text(L);
paint();
document.fonts &&
  document.fonts.ready.then(() => {
    scene && scene.refont();
    measure();
  });
new ResizeObserver(measure).observe(document.body);
const intro = scene && !red && scrollY < 40 && !location.hash;
if (intro) bd.add("pre");
requestAnimationFrame((ms) => {
  scene && scene.render(ms / 1000);
  bd.add("ready");
  if (intro)
    setTimeout(() => {
      if (scrollY < vh * 0.14) fail();
      else bd.remove("pre");
    }, 650);
  loop(ms);
});
