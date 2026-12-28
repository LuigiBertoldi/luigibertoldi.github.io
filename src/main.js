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
const FIG = [BOT, [painel, 760, 428], PS, [chamados, 760, 440], [site, 760, 440]];
const $ = (s, e = document) => e.querySelector(s),
  $$ = (s, e = document) => [...e.querySelectorAll(s)];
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
let apState = "ok",
  rvState = "ok";
const ORD = [0, 2, 3, 1];
function menu(v) {
  const n = $("#nav");
  n.classList.toggle("on", v);
  $("#mb").setAttribute("aria-expanded", v);
}
function text(l) {
  L = l;
  document.documentElement.lang = l === "pt" ? "pt-BR" : l;
  const d = T[l];
  $$("[data-t]").forEach((e) => {
    const v = d[e.dataset.t];
    if (v != null) e.textContent = v;
  });
  $("#skills").innerHTML = "";
  d.skills.forEach((s, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "sk";
    b.innerHTML = "<b></b><span></span>";
    $("b", b).textContent = s[0];
    $("span", b).textContent = s[1];
    b.onpointerenter = b.onfocus = b.onclick = () => pick(i);
    $("#skills").append(b);
  });
  pick(-1);
  const el = (t, c, x) => {
    const e = document.createElement(t);
    if (c) e.className = c;
    if (x != null) e.textContent = x;
    return e;
  };
  $$("[data-c]").forEach((s) => {
    const n = +s.dataset.c,
      c = d.cases[n];
    $(".of", s).textContent = d.of.replace("{}", ORD.indexOf(n) + 1);
    $("h2", s).textContent = c[0];
    $(".t", s).textContent = c[1];
    $(".res2", s).textContent = c[4];
  });
  $("#cl").replaceChildren(
    ...d.pj.map((c, n) => {
      const a = el("article"),
        b = el("div");
      b.append(el("p", "", c[1]), el("p", "tk", c[2]));
      [
        [c[4], d.demo],
        [c[3], d.code],
      ].forEach(([u, x]) => {
        if (!u) return;
        const k = el("a", "lk", x);
        k.href = u;
        k.target = "_blank";
        k.rel = "noopener";
        b.append(k);
      });
      if (c[5]) {
        const k = el("details"),
          u = el("ul");
        k.open = innerWidth > innerHeight;
        u.append(...c[5].map((x) => el("li", "", x)));
        k.append(el("summary", "", d.dec), u);
        b.insertBefore(k, b.querySelector(".lk"));
      }
      const w = el("div"),
        f = el("figure"),
        g = FIG[n];
      if (typeof g === "string") {
        const q = el("pre");
        q.setAttribute("role", "img");
        q.setAttribute("aria-label", d.figs[n]);
        g.split("\n").forEach((z) => q.append(el(z.startsWith("#") ? "i" : "span", "", z), "\n"));
        f.append(q);
      } else {
        const m = el("img");
        [m.src, m.width, m.height] = g;
        m.alt = d.figs[n];
        m.loading = "lazy";
        m.decoding = "async";
        f.append(m);
      }
      w.append(el("h3", "", c[0]), f);
      a.append(w, b);
      return a;
    }),
  );
  $("#nav").replaceChildren(
    ...["acc", "pj", "ex", "ab", "ct"].map((id, n) => {
      const a = el("a", "", d.nav[n]);
      a.href = "#" + id;
      a.onclick = () => menu(false);
      return a;
    }),
  );
  $("#mb").setAttribute("aria-label", d.menu);
  $$("[data-cv]").forEach((a) => (a.href = `cv/luigi-bertoldi-${l}.pdf`));
  $("#jobs").replaceChildren(
    ...d.jobs.map((j) => {
      const a = el("article", j[4] ? "big" : ""),
        w = el("div", "jh"),
        b = el("div", "jb");
      w.append(el("h3", "", j[0]), el("p", "co", j[1]), el("p", "when", j[2]));
      b.append(el("p", "jd", j[3]));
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
      a.append(w, b);
      return a;
    }),
  );
  $("#langs").innerHTML = "";
  d.langs.forEach((x) => {
    const e = document.createElement("li");
    e.innerHTML = "<b></b><span></span>";
    $("b", e).textContent = x[0];
    $("span", e).textContent = x[1];
    $("#langs").append(e);
  });
  $$(".lang [data-l]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.l === l));
  setAp();
  ask();
  fit();
  try {
    localStorage.setItem("lb-l", l);
  } catch (e) {}
}
/* abertura: tudo cai, o visitante chama, tudo volta */
const bd = document.body.classList,
  sp = $("#sp"),
  big = $("#big");
let st = "up",
  auto,
  t0 = null;
function fit() {
  sp.textContent = T[L].dn_h;
  big.textContent = T[L].dn_h;
  if (st !== "fail") return;
  const w = innerWidth,
    h = innerHeight,
    pt = w <= h;
  sp.style.fontSize = "100px";
  const s = Math.min(((pt ? w - 40 : w * 0.5) / sp.offsetWidth) * 100, h * (pt ? 0.17 : 0.25));
  sp.style.fontSize = big.style.fontSize = s + "px";
  const r = sp.getBoundingClientRect(),
    q = $("#stage").getBoundingClientRect();
  big.style.left = r.left + "px";
  big.style.top = r.top - q.top + "px";
}
function center() {
  const s = $("#stage").style,
    pt = innerWidth <= innerHeight;
  s.setProperty("--fx", pt ? "50%" : "73%");
  s.setProperty("--fy", pt ? "34%" : "52%");
}
function fail() {
  if (!scene || red || st === "fail") return;
  clearTimeout(auto);
  center();
  st = "fail";
  bd.remove("pre", "done");
  bd.add("fail");
  scene.blow();
  fit();
  measure();
  auto = setTimeout(() => fix(true), 9000);
}
function fix(self) {
  if (st !== "fail") return;
  clearTimeout(auto);
  st = "up";
  scene.fix();
  bd.remove("fail");
  bd.add("done", "lock");
  measure();
  setTimeout(() => bd.remove("lock"), 900);
  if (!self) $("#h1").focus({ preventScroll: true });
}
$("#call").onclick = () => fix();
$("#mb").onclick = () => menu(!$("#nav").classList.contains("on"));
addEventListener("keydown", (e) => e.key === "Escape" && menu(false));
addEventListener("scroll", () => menu(false), { passive: true });
const dg = $("#dg");
$("#dgx").onclick = () => dg.close();
dg.onclick = (e) => {
  if (e.target === dg && e.clientX < dg.getBoundingClientRect().left) dg.close();
};
let cur = 0;
function openCase(n) {
  const d = T[L],
    c = d.cases[n];
  cur = n;
  $("#dgn").textContent = d.of.replace("{}", ORD.indexOf(n) + 1);
  $("#dgh").textContent = c[0];
  const row = (k, v, cls) => {
    const r = document.createElement("div"),
      t = document.createElement("dt"),
      x = document.createElement("dd");
    r.className = cls || "";
    t.textContent = k;
    x.textContent = v;
    r.append(t, x);
    return r;
  };
  $("#dgl").replaceChildren(
    ...d.lab.map((k, i) => row(k, c[i + 1], i === 3 && "res")),
    row(d.tools, d.ct_tools[n]),
  );
  /* desenho da solucao: + deu certo, - falhou */
  const ol = document.createElement("ol"),
    steps = d.flow[n],
    h = document.createElement("h3");
  h.textContent = d.flow_h;
  steps.forEach((x, i) => {
    const li = document.createElement("li");
    li.className = Array.isArray(x) ? "two" : "";
    [x].flat().forEach((z) => {
      const e = document.createElement("span");
      e.textContent = z.replace(/^[+-]/, "");
      e.className = z[0] === "+" ? "y" : z[0] === "-" ? (i === steps.length - 1 ? "z f" : "z") : "";
      li.append(e);
    });
    if (i < steps.length - 1)
      li.insertAdjacentHTML(
        "beforeend",
        '<svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true"><path d="M1 8h19M13 1.5 20 8l-7 6.5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
      );
    ol.append(li);
  });
  $("#dgf").replaceChildren(h, ol);
  if (!dg.open) dg.showModal();
  dg.scrollTop = 0;
}
$$("[data-see]").forEach((b) => (b.onclick = () => openCase(+b.dataset.see)));
$("#dgnx").onclick = () => {
  openCase(ORD[(ORD.indexOf(cur) + 1) % ORD.length]);
  $("#dgh").focus();
};
let scene = null;
const skMod = [1, 4, 2, 0, 3];
function pick(i) {
  $$(".sk").forEach((b, k) => b.classList.toggle("on", k === i));
  scene && scene.focus(i < 0 ? -1 : skMod[i]);
}
function setAp() {
  const d = T[L];
  $("#apmsg").textContent = d["ap_" + apState];
  $("#rvmsg").textContent = d["rv_" + rvState];
}
let apT;
$("#ap").onclick = () => {
  clearTimeout(apT);
  scene && scene.drop();
  apState = "down";
  setAp();
  apT = setTimeout(() => {
    scene && scene.restore();
    apState = "back";
    setAp();
  }, 3600);
};
let rvT;
$("#rv").onclick = () => {
  clearTimeout(rvT);
  scene && scene.unplug(true);
  rvState = "down";
  setAp();
  rvT = setTimeout(() => {
    scene && scene.unplug(false);
    rvState = "back";
    setAp();
  }, 3600);
};
$$(".lang [data-l]").forEach((b) => (b.onclick = () => text(b.dataset.l)));

/* sala escura: tres decisoes, e o rack reage a cada uma */
let qi = 0,
  got = -1,
  labT;
function ask() {
  const d = T[L].play,
    [q, op, good] = d.q[qi];
  $("#pn").textContent = d.n.replace("{}", qi + 1);
  $("#pq").textContent = q;
  $("#po").replaceChildren(
    ...op.map((o, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = o[0];
      b.disabled = got >= 0;
      if (got >= 0 && i === good) b.className = "y";
      else if (got === i) b.className = "z";
      b.onclick = () => answer(i);
      return b;
    }),
  );
  const r = $("#pr");
  r.replaceChildren();
  $("#pf").hidden = got < 0;
  if (got < 0) return;
  const last = qi === d.q.length - 1,
    a = document.createElement("b"),
    e = document.createElement("p");
  a.textContent = got === good ? d.ok : d.no;
  e.textContent = op[got][1];
  r.append(a, e);
  if (last) {
    const z = document.createElement("p");
    z.textContent = d.end;
    r.append(z);
  }
  $("#px").textContent = last ? d.ag : d.nx;
  $("#px").className = last ? "btn o" : "btn";
  $("#pc").hidden = !last;
  $("#pc").className = "btn";
}
function answer(i) {
  got = i;
  const right = i === T[L].play.q[qi][2];
  ask();
  measure();
  $("#px").focus({ preventScroll: true });
  if (!scene) return;
  clearTimeout(labT);
  scene.calm();
  /* conta: cabos soltam. ponto: um cai na tela. link: tudo pisca e volta */
  if (qi === 0) scene.unplug(right);
  else if (qi === 1) scene.drop();
  else scene.blink(right);
  if (!right) scene.drop();
  labT = setTimeout(() => scene.calm(), right ? 3800 : 5200);
}
$("#px").onclick = () => {
  qi = (qi + 1) % 3;
  got = -1;
  scene && scene.calm();
  ask();
  measure();
  $("#pq").focus({ preventScroll: true });
};

const secs = $$(".ch"),
  cv = $("#c"),
  stage = $("#stage"),
  hd = $("header"),
  root = document.documentElement;
let tt = [],
  tall = false,
  tops = [],
  vh = innerHeight,
  vw = innerWidth,
  p = 0;
const colors = [
  "#1d4dff",
  "#ff6a13",
  "#0a7a42",
  "#5a2d16",
  "#1d4dff",
  "#e9edf0",
  "#e9edf0",
  "#ffffff",
  "#07090d",
  "#15181b",
  "#e9edf0",
  "#1d4dff",
].map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
const dark = [1, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 1];
function measure() {
  vh = innerHeight;
  vw = innerWidth;
  tops = secs.map((s) => [s.offsetTop, s.offsetHeight]);
  tt = secs.map((s) =>
    s.classList.contains("pin") ? s.firstElementChild.firstElementChild.offsetTop - 14 : vh,
  );
  tall = vw <= vh;
  scene && scene.resize(stage.clientWidth, stage.clientHeight);
  fit();
}
function progress() {
  const y = scrollY + vh * 0.5;
  let i = 0;
  while (i < tops.length - 1 && y >= tops[i + 1][0]) i++;
  const k = (y - tops[i][0]) / tops[i][1];
  /* o meio de cada capitulo vale um numero inteiro */
  const c = tops.map((a, n) => (n === 0 ? vh * 0.5 : a[0] + a[1] / 2));
  let j = 0;
  while (j < c.length - 2 && y >= c[j + 1]) j++;
  return Math.min(c.length - 1, Math.max(0, j + (y - c[j]) / (c[j + 1] - c[j])));
}
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
function paint() {
  p = progress();
  if (st === "fail" && scrollY > vh * 0.14) fix(true);
  const w0 = tt[0] + (st === "fail" ? -vh * 0.045 : 0);
  t0 = t0 == null ? w0 : t0 + (w0 - t0) * 0.12;
  const i = Math.min(colors.length - 2, Math.floor(p)),
    f = cl((p - i - 0.38) / 0.24);
  stage.style.backgroundColor = `rgb(${colors[i].map((v, k) => Math.round(v + (colors[i + 1][k] - v) * f))})`;
  const bg = stage.style.backgroundColor,
    ff = cl((p - i - 0.18) / 0.64),
    sf = ff * ff * (3 - 2 * ff),
    last = secs.length - 1,
    open = 1 - cl(Math.min(p / 0.6, (last - p) / 0.6));
  let u = 0;
  while (u < tops.length - 1 && scrollY + 36 >= tops[u + 1][0]) u++;
  const so = secs[u].classList.contains("solid"),
    n = so ? u : Math.round(p);
  document.body.classList.toggle("dk", !!dark[n]);
  hd.style.backgroundColor = so ? `rgb(${colors[u]})` : "transparent";
  if (tall) {
    const ya = i ? tt[i] : t0,
      y = ya + (tt[i + 1] - ya) * sf;
    scene && scene.area(64 / vh, y / vh);
    cv.style.clipPath = open > 0.02 ? "none" : `inset(60px 0 ${Math.max(0, stage.clientHeight - y)}px 0)`;
  } else cv.style.clipPath = open > 0.02 ? "none" : "inset(60px 0 0 0)";
  secs.forEach((s, k) => {
    if (!s.classList.contains("pin")) return;
    const a = Math.abs(p - k),
      o = cl((0.46 - a) / 0.14),
      e = s.firstElementChild;
    e.style.opacity = o;
    e.style.visibility = o < 0.02 ? "hidden" : "visible";
    e.style.transform = red ? "" : `translateY(${(k - p) * 46}px)`;
  });
  scene && scene.setProgress(p);
}
let on = true,
  shown = true;
function loop(ms) {
  if (!on) return;
  requestAnimationFrame(loop);
  paint();
  const covered = tops.some(
    (a, n) => secs[n].classList.contains("solid") && scrollY >= a[0] && scrollY + vh <= a[0] + a[1],
  );
  if (scene && !covered && shown) scene.render(red ? 8 : ms / 1000);
}
addEventListener("visibilitychange", () => {
  shown = !document.hidden;
});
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
text(L);
try {
  scene = createScene(cv, { reduced: red, small });
} catch (e) {
  document.body.classList.add("no3d");
}
measure();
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
