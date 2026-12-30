import { createScene } from "./dc.js";
import { sound } from "./sound.js";
import { T } from "./texts.js";
import { botDemo, intDemo, toolDemo, netDemo, portalDemo, psDemo, secDemo, stopDemos } from "./demos.js";
import chamadosFile from "./fig/chamados.webp";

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
const chamados = "assets/" + chamadosFile.replace("./", "");
/* areas do trabalho. Integracoes nao tem parada no corredor: a demonstracao dela e o teste de conexao */
const AREAS = ["seg", "red", "int", "nuv", "sup"],
  STOPS = AREAS.filter((id) => id !== "int");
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
/* a demonstracao de cada projeto, que funciona na propria pagina */
function figure(n, d) {
  if (n === 0) return botDemo(L);
  if (n === 1) return netDemo(L);
  if (n === 2) return psDemo(L, PS);
  if (n === 4) return secDemo(L);
  if (n === 5) return intDemo(L);
  if (n === 6) return toolDemo();
  const m = el("img");
  Object.assign(m, { src: chamados, width: 1100, height: 637, alt: "", loading: "lazy", decoding: "async" });
  return portalDemo(L, m, d.pj[3][4], d.pj[3][0]);
}
const link = (href, x) => {
  const k = el("a", "lk", x);
  return Object.assign(k, { href, target: "_blank", rel: "noopener" });
};
function job(j, d) {
  const a = el("article"),
    b = el("div");
  b.append(el("h3", "", j[0]), el("p", "co", j[1]), el("p", "jd", j[3]));
  if (j[4]) {
    const q = el("dl"),
      k = el("details");
    k.open = false;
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
  const at = (path) => path.split(".").reduce((o, k) => o?.[k], d) ?? "";
  $$("[data-p]").forEach((e) => (e.textContent = at(e.dataset.p)));
  $$("[data-ul]").forEach((e) => e.replaceChildren(...d.pj[e.dataset.ul][5].map((x) => el("li", "", x))));
  $$("[data-fig]").forEach((e) => e.replaceChildren(figure(+e.dataset.fig, d)));
  $$("[data-lk]").forEach((e) => {
    const c = d.pj[e.dataset.lk];
    e.replaceChildren(...[c[4] && link(c[4], d.demo), c[3] && link(c[3], d.code)].filter(Boolean));
  });
  /* dois blocos, para o celular mostrar um por tela */
  $("#jobs").replaceChildren(
    ...[d.jobs.slice(0, 2), d.jobs.slice(2)].map((g) => {
      const k = el("div", "bloco");
      k.append(...g.map((j) => job(j, d)));
      return k;
    }),
  );
  $("#langs").textContent = d.langs.map((x) => `${x[0]} (${x[1]})`).join(", ") + ".";
  const go = (id, x) => {
    const a = el("a", "", x);
    a.href = "#" + id;
    a.onclick = () => menu(false);
    return a;
  };
  $("#nav").replaceChildren(...[...AREAS, "ex", "ct"].map((id, n) => go(id, d.nav[n])));
  $("#map").replaceChildren(...AREAS.map((id, n) => go(id, d.nav[n])));
  $("#mb").setAttribute("aria-label", d.menu);
  [["#lt", d.light], ["#sd", d.sound]].forEach(([s, x]) => {
    $(s).setAttribute("aria-label", x);
    $(s).title = x;
  });
  $("#sp").textContent = d.dn_h.replace("\n", " ");
  $("#map").setAttribute("aria-label", d.map);
  $("#ars").setAttribute("aria-label", d.map);
  $(".snd").textContent = sound.on ? d.snd_off : d.snd_on;
  signs();
  $$("[data-cv]").forEach((a) => (a.href = `cv/luigi-bertoldi-${l}.pdf`));
  $$(".lang [data-l]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.l === l));
  Object.keys(runs).forEach(idle);
  measure();
  $("#priv").href = `privacidade.html#${l}`;
}

/* abertura: tudo cai, o visitante chama, a luz volta modulo por modulo */
const bd = document.body.classList,
  stage = $("#stage"),
  cv = $("#c"),
  secs = $$(".ch");
let st = "up",
  vh = innerHeight,
  vw = innerWidth,
  tall = vw <= vh;
const RED = "#ff1206",
  WHITE = "#8d9ba6",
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
  if (!busy.hom) scene.scan({ n: 42, bad: [16, 30] });
}
function fail() {
  if (!scene || st === "fail") return;
  st = "fail";
  bd.remove("done");
  bd.add("fail");
  scene.blow();
  sound.crash();
  sound.power(false);
  signs({ now: true });
  measure();
}
function fix(self) {
  if (st !== "fail") return;
  st = "up";
  scene.fix();
  sound.power(true);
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
const tell = (id, k, v) => ($(`.sim[data-id=${id}] .say`).textContent = T[L].run[id][k].replace("{}", v));
const busy = {};
function idle(id) {
  const b = $(`.sim[data-id=${id}] .go1`);
  b.textContent = T[L].run[id][0];
  if (!busy[id]) {
    tell(id, 1);
  }
}
const num = (s) => s.toLocaleString(L === "pt" ? "pt-BR" : L, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
/* itens reprovados na simulacao */
const BAD = [16, 30];
const runs = {
  /* na simulacao a reserva assume em 10 segundos */
  async sup() {
    const P = scene.panels.sup,
      t1 = performance.now();
    scene.link(false);
    sound.crash();
    for (;;) {
      const s = (performance.now() - t1) / 1000;
      if (s >= 10) break;
      tell("sup", 2, num(s));
      P.say([T[L].pn.off, num(s) + " S"], RED, { now: true, bar: s / 10 });
      await wait(100);
    }
    scene.backup();
    P.say(T[L].pn.sup2.map((x) => x.replace("{}", num(10))), "#4aa3ff");
    tell("sup", 3, num(10));
    await wait(7000);
    scene.link(true);
  },
  async acc() {
    tell("acc", 2);
    for (let k = 0; k < 3; k++) {
      if (k === 1) {
        scene.door(false);
        scene.panels.acc.say(T[L].pn.acc2, RED);
        sound.clunk(1);
      }
      await wait(900);
    }
    tell("acc", 3);
    await wait(5200);
    scene.door(true);
  },
  async hom() {
    const bad = BAD;
    for (let n = 0; n <= 42; n++) {
      scene.scan({ n, bad });
      tell("hom", 2, n);
      if (n) sound.tick(bad.includes(n - 1));
      await wait(n === 17 || n === 31 ? 700 : 70);
    }
    tell("hom", 3);
  },
};
Object.keys(runs).forEach((id) => {
  $(`.sim[data-id=${id}] .go1`).onclick = async (e) => {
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
  sound.power(!scene.dark);
  sound.clunk(scene.dark ? 0.6 : 1);
  $("#lt").setAttribute("aria-pressed", scene.dark);
};
/* o som so liga quando a pessoa pede */
const snd = () => {
  const v = sound.toggle();
  $$("#sd, .snd").forEach((b) => b.setAttribute("aria-pressed", v));
  $(".snd").textContent = v ? T[L].snd_off : T[L].snd_on;
};
$$("#sd, .snd").forEach((b) => (b.onclick = snd));
$$(".lang [data-l]").forEach((b) => (b.onclick = () => {
  text(b.dataset.l);
  /* so guarda o idioma de quem escolheu, e so no navegador da pessoa */
  try {
    localStorage.setItem("lb-l", b.dataset.l);
  } catch (e) {}
}));

function measure() {
  vh = innerHeight;
  vw = innerWidth;
  tall = vw <= vh;
  const w = stage.clientWidth,
    h = stage.clientHeight;
  if (scene && (w !== measure.w || h !== measure.h)) scene.resize((measure.w = w), (measure.h = h));
  /* o botao da cena fica junto da parte onde o corredor aparece */
  $$("[data-sim]").forEach((e) => (tall ? $(".tit > div", e.parentNode) : e).append($(`#${e.closest("section").id} .sim`)));
  lay();
}
/* rolar a pagina e andar no corredor: cada altura da pagina corresponde a um ponto do caminho */
const ends = [$("#top"), $("#ct")],
  strips = $$(".tit"),
  opens = $$(".abre");
const up = $("#up");
let road = [[0, 0]],
  seen = false,
  mark = null;
function space() {
  if (!scene?.room) return;
  const y = (e) => e.getBoundingClientRect().top,
    block = st === "fail" ? $("#dn") : up;
  /* celular deitado: letreiro na metade esquerda, texto na direita */
  if (!tall && vh <= 520) scene.room("top", 54, vh - 12, 0, block.getBoundingClientRect().left - 16);
  else scene.room("top", 66, y($("#tx")) + scrollY - 14);
  if (tall) {
    const b = $("#red .tit");

    scene.room("sup", 104 + 8, 104 + y($("div", b)) - y(b) - 12);
  } else scene.room("sup", 0, 0);
}
new ResizeObserver(space).observe(up);
new ResizeObserver(space).observe($("#dn"));
function lay() {
  space();
  const y = (e) => e.getBoundingClientRect().top + scrollY;
  road = [[0, 0]];
  STOPS.forEach((id, i) => {
    const t = y($("#" + id));
    road.push([t, i + 0.94], [t + vh * 0.4, i + 1.03]);
  });
  road.push([Math.max(y($("#ct")), road.at(-1)[0] + 1), STOPS.length + 1]);
}
function walk(y) {
  let k = road.findIndex((x) => x[0] > y);
  if (k < 0) return road.at(-1)[1];
  if (!k) return 0;
  const [y0, s0] = road[k - 1],
    [y1, s1] = road[k];
  return s0 + ((s1 - s0) * (y - y0)) / (y1 - y0);
}
function paint() {
  if (st === "fail" && scrollY > vh * 0.3) fix(true);
  /* o 3D so e desenhado quando alguma parte do corredor aparece */
  const on = [...ends, ...(tall ? strips : opens)].some((w) => {
    const r = w.getBoundingClientRect();
    return r.bottom > 0 && r.top < vh;
  });
  if (scene && on) scene[seen ? "setProgress" : "jump"](walk(scrollY));
  seen = on;
  /* o texto da abertura some antes de chegar ao menu */
  const o = Math.max(0, 1 - Math.max(0, scrollY - vh * 0.06) / (vh * 0.34));
  if (o !== up.o) {
    up.o = o;
    up.style.opacity = o;
    up.style.visibility = o ? "" : "hidden";
  }
  const now = secs.findLast((x) => x.getBoundingClientRect().top < vh * 0.45) || secs[0];
  if (now === mark) return;
  mark = now;
  bd.toggle("past", now !== secs[0]);
  bd.toggle("mid", now !== secs[0] && now.id !== "ct");
  $$("#map a, #nav a").forEach((a) => a.toggleAttribute("aria-current", a.hash === "#" + now.id));
}
/* no computador, quando a rolagem para no meio de duas telas, a pagina termina o caminho sozinha */
const telas = $$(".hero, .tela, .solid, .end"),
  mouse = matchMedia("(pointer: fine)");
let lastY = scrollY,
  dir = 1,
  rest = 0;
function settle() {
  if (tall || vh < 640 || !mouse.matches || st === "fail") return;
  const room = vh - 60,
    y = scrollY,
    top = telas.map((e, i) => (i ? Math.round(e.getBoundingClientRect().top + y - 60) : 0)),
    i = top.findLastIndex((t) => t <= y + 2),
    end = top[i] + Math.max(0, Math.round(telas[i].offsetHeight - (i ? room : vh)));
  if (y <= end + 2 || i === telas.length - 1) return;
  scrollTo({ top: dir > 0 ? top[i + 1] : end, behavior: red ? "auto" : "smooth" });
}
addEventListener(
  "scroll",
  () => {
    if (Math.abs(scrollY - lastY) > 1) dir = scrollY > lastY ? 1 : -1;
    lastY = scrollY;
    clearTimeout(rest);
    rest = setTimeout(settle, 130);
  },
  { passive: true },
);
let shown = true;
function loop(ms) {
  requestAnimationFrame(loop);
  paint();
  /* leve ou lento demais: desenha menos vezes, para a pagina nunca travar */
  if (!scene || !seen || !shown || (ms - last3d < (scene.tired ? 90 : 0))) return;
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
  scene.onSpark = () => sound.spark();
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
