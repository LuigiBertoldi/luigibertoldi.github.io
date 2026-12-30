// Versoes pequenas dos projetos, que rodam na propria pagina com as mesmas regras do codigo publicado.
import { T } from "./texts.js";

const el = (t, c, x) => {
  const e = document.createElement(t);
  if (c) e.className = c;
  if (x != null) e.textContent = x;
  return e;
};
const btn = (x, f) => {
  const b = el("button", "btn", x);
  b.type = "button";
  b.onclick = f;
  return b;
};
const timers = new Set();
const later = (f, ms) => {
  const id = setTimeout(() => {
    timers.delete(id);
    f();
  }, ms);
  timers.add(id);
  return id;
};
/* troca de idioma refaz as demos: para o que estava rodando */
export const stopDemos = () => {
  timers.forEach(clearTimeout);
  timers.clear();
};

/* bot-de-alertas, regras.py: avisa quando comeca, lembra e avisa quando normaliza */
export function botDemo(l) {
  const w = T[l].w,
    box = el("div", "demo bot"),
    log = el("div", "msg"),
    out = el("output"),
    lab = el("label", "", w.temp + " "),
    r = el("input"),
    LIMIT = 33;
  let last = null,
    now = 0;
  const fmt = (v) => (+v).toLocaleString(l === "pt" ? "pt-BR" : l, { minimumFractionDigits: 1 }) + " °C";
  log.setAttribute("aria-live", "polite");
  log.append(el("p", "none", w.none));
  const say = (x) => {
    log.querySelector(".none")?.remove();
    log.append(el("p", "", x));
    while (log.children.length > 4) log.firstChild.remove();
  };
  const decide = () => {
    const v = +r.value,
      hit = v >= LIMIT;
    if (hit && last === null) {
      last = now;
      say(`⚠️ Calor em Blumenau: ${v.toFixed(1)}`);
    } else if (hit && now - last >= 120) {
      last = now;
      say(`⏰ Calor em Blumenau continua: ${v.toFixed(1)}`);
    } else if (!hit && last !== null) {
      last = null;
      say(`✅ Calor em Blumenau normalizou: ${v.toFixed(1)}`);
    }
  };
  Object.assign(r, { type: "range", name: "temperatura", min: 20, max: 40, step: 0.1, value: 27.4 });
  out.textContent = fmt(r.value);
  r.oninput = () => {
    out.textContent = fmt(r.value);
    decide();
  };
  lab.append(out, r);
  const row = el("div", "ctl");
  row.append(
    lab,
    btn(w.hour, () => {
      now += 120;
      decide();
    }),
  );
  box.append(log, row, el("p", "tl", w.rule));
  return box;
}

/* painel-de-rede, regras.py: so vira "fora do ar" depois de tres leituras seguidas com falha */
export function netDemo(l) {
  const w = T[l].w,
    box = el("div", "demo net"),
    top = el("p", "sum"),
    grid = el("ul"),
    pts = ["Recepção", "Auditório", "Cozinha", "Biblioteca", "Sala Azul", "Corredor A"].map((n, i) => ({
      n,
      a: 5 + ((i * 7) % 9),
      b: 9 + ((i * 5) % 12),
      up: true,
      bad: 0,
    }));
  top.setAttribute("role", "status");
  const items = pts.map((p) => {
    const li = el("li"),
      s = el("strong"),
      q = el("span"),
      b = btn("", () => {
        p.up = !p.up;
        if (p.up) p.bad = 0;
        else read(p);
        paint();
      });
    li.append(el("b", "", p.n), s, q, b);
    grid.append(li);
    return [p, li, s, q, b];
  });
  const read = (p) => {
    if (p.up) return;
    p.bad = Math.min(3, p.bad + 1);
    paint();
    if (p.bad < 3) later(() => read(p), 1100);
  };
  function paint() {
    let n = 0;
    items.forEach(([p, li, s, q, b]) => {
      const st = p.up ? "ok" : p.bad >= 3 ? "fora" : "atencao";
      if (st === "fora") n++;
      li.className = st;
      s.textContent = w.st[st];
      q.textContent = p.up ? `2.4G: ${p.a}   5G: ${p.b}` : w.noresp.replace("{}", p.bad);
      b.textContent = p.up ? w.drop : w.back;
      b.setAttribute("aria-label", b.textContent + " " + p.n);
    });
    box.classList.toggle("alerta", n > 0);
    top.textContent = n ? (n === 1 ? w.d1 : w.dn.replace("{}", n)) : w.up;
  }
  paint();
  box.append(top, grid);
  return box;
}

/* desligar-usuario-entra: mesma ordem de passos e mesmas mensagens do script */
const OUT = [
  "PS> ./Desligar-Usuario.ps1 -Usuario ana@exemplo.com",
  "Conta: Ana Exemplo",
  "Grupos: 2. Licenças: 1.",
  "Bloquear entrada            Feito",
  "Encerrar sessões            Feito",
  "Tirar do grupo Vendas       Feito",
  "Tirar do grupo Relatórios   Feito",
  "Tirar licenças              Feito",
  "Conferir                    Feito",
  "Desligamento concluído e conferido.",
];
export function psDemo(l, code) {
  const w = T[l].w,
    box = el("div", "demo ps"),
    pre = el("pre");
  code.split("\n").forEach((z) => pre.append(el(z.startsWith("#") ? "i" : "span", "", z), "\n"));
  const b = btn(w.sim, () => {
    b.disabled = true;
    pre.replaceChildren();
    OUT.forEach((x, i) =>
      later(
        () => {
          pre.append(el(i === 0 ? "b" : "span", "", x), "\n");
          if (i === OUT.length - 1) {
            b.disabled = false;
            b.textContent = w.again;
          }
        },
        i * 420,
      ),
    );
  });
  pre.setAttribute("aria-live", "polite");
  box.append(pre, b);
  return box;
}

/* portal de chamados: a demonstracao publicada, aberta dentro da pagina */
export function portalDemo(l, img, url, title) {
  const w = T[l].w,
    box = el("div", "demo portal");
  const b = btn(w.open, () => {
    const f = el("iframe");
    f.src = url;
    f.title = title;
    f.loading = "lazy";
    box.replaceChildren(f);
    f.focus();
  });
  box.append(img, b);
  return box;
}

/* confere de verdade, no navegador de quem visita, o que o texto promete */
export function secDemo(l) {
  const w = T[l].w.sec,
    box = el("div", "demo sec"),
    ul = el("ul");
  const checks = [
    () => [location.protocol === "https:", location.protocol === "https:" ? w.yes : w.nao],
    () => {
      const n = document.cookie.split(";").filter((x) => x.trim()).length;
      return [n === 0, String(n)];
    },
    () => {
      const n = performance.getEntriesByType("resource").filter((r) => /^http/.test(r.name) && new URL(r.name).origin !== location.origin).length;
      return [n === 0, String(n)];
    },
    () => {
      const on = !!document.querySelector('meta[http-equiv="Content-Security-Policy"]');
      return [on, on ? w.on : w.nao];
    },
    () => [top === self, top === self ? w.nao : w.yes],
  ];
  const rows = w.r.map((x) => {
    const li = el("li"),
      v = el("span"),
      s = el("strong", "", w.wait);
    li.append(el("b", "", x), v, s);
    ul.append(li);
    return [li, v, s];
  });
  const b = btn(w.b, () => {
    b.disabled = true;
    rows.forEach(([li, v, s]) => {
      li.className = "";
      v.textContent = "";
      s.textContent = w.wait;
    });
    rows.forEach(([li, v, s], i) =>
      later(
        () => {
          const [ok, val] = checks[i]();
          li.className = ok ? "ok" : "ruim";
          v.textContent = val;
          s.textContent = ok ? w.ok : w.no;
          if (i === rows.length - 1) b.disabled = false;
        },
        250 + i * 350,
      ),
    );
  });
  ul.setAttribute("aria-live", "polite");
  box.append(ul, b);
  return box;
}

/* diagnostico de integracao: testa em camadas e para na primeira que falha.
   Cada erro para em uma camada: 0 DNS, 1 rota, 2 porta, 3 certificado, 4 API */
const STOP = [4, 4, 4, 4, 2, 1],
  CODE = ["401 Unauthorized", "403 Forbidden", "404 Not Found", "500 Internal Server Error", "TCP timeout", "10.0.0.0/8 ?"],
  GOOD = ["api.exemplo.com = 203.0.113.10", "3 ms", "TCP 443", "TLS 1.3", ""];
export function intDemo(l) {
  const w = T[l].w.dg,
    box = el("div", "demo int"),
    set = el("fieldset"),
    ul = el("ul"),
    out = el("p", "sum", w.pr);
  let pick = 0;
  set.append(el("legend", "", w.h));
  w.it.forEach((x, i) => {
    const lab = el("label"),
      r = el("input");
    Object.assign(r, { type: "radio", name: "erro", value: i, checked: !i });
    r.onchange = () => {
      pick = i;
      clear();
    };
    lab.append(r, el("span", "", x));
    set.append(lab);
  });
  const rows = w.st.map((x) => {
    const li = el("li"),
      v = el("span"),
      s = el("strong");
    li.append(el("b", "", x), v, s);
    ul.append(li);
    return [li, v, s];
  });
  const clear = () => {
    stopDemos.int?.();
    rows.forEach(([li, v, s]) => {
      li.className = "";
      v.textContent = "";
      s.textContent = w.nt;
    });
    out.textContent = w.pr;
    b.disabled = false;
  };
  const b = btn(w.b, () => {
    clear();
    b.disabled = true;
    const k = pick;
    let off = false;
    stopDemos.int = () => (off = true);
    for (let i = 0; i <= STOP[k]; i++)
      later(
        () => {
          if (off) return;
          const [li, v, s] = rows[i],
            bad = i === STOP[k];
          li.className = bad ? "ruim" : "ok";
          v.textContent = bad ? CODE[k] : GOOD[i];
          s.textContent = bad ? w.no : w.ok;
          if (!bad) return;
          out.textContent = w.r[k];
          b.disabled = false;
        },
        250 + i * 450,
      );
  });
  out.setAttribute("role", "status");
  box.append(set, b, ul, out);
  clear();
  return box;
}

/* a ferramenta de linha de comando do projeto, com a saida de verdade dela */
export function toolDemo() {
  const box = el("div", "demo ps"),
    pre = el("pre");
  [
    ["i", "$ python diagnostico.py https://api.exemplo.com/v1/pedidos"],
    ["span", ""],
    ["b", "certo  DNS          203.0.113.10"],
    ["b", "certo  Porta 443    aberta"],
    ["b", "certo  Certificado  TLSv1.3"],
    ["s", "PAROU  API          401 Unauthorized"],
    ["span", ""],
    ["span", "Rede e porta estão certas. A credencial foi recusada: conferir chave, validade e ambiente."],
  ].forEach(([k, x]) => pre.append(el(k, "", x), "\n"));
  box.append(pre);
  return box;
}
