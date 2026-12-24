// Gera os curriculos em PDF a partir dos mesmos textos do site.
// Uso: npm run cv (precisa do Google Chrome ou Chromium instalado).
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { T } from "../src/texts.js";

const chrome = process.env.CHROME || "google-chrome";
const font = readFileSync(
  "node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2",
).toString("base64");
const H = {
  pt: { ed: "Formação", la: "Idiomas", ca: "Resultados", sk: "O que sei operar", cv: "Currículo" },
  en: { ed: "Education", la: "Languages", ca: "Results", sk: "Skills", cv: "Résumé" },
  es: { ed: "Formación", la: "Idiomas", ca: "Resultados", sk: "Competencias", cv: "Currículum" },
  it: { ed: "Formazione", la: "Lingue", ca: "Risultati", sk: "Competenze", cv: "Curriculum" },
};
const ED = {
  pt: ["Ciência da Computação, UniSociesc (cursando)", "Técnico em Desenvolvimento de Sistemas, SENAI"],
  en: ["Computer Science, UniSociesc (in progress)", "Technical degree in Systems Development, SENAI"],
  es: ["Ciencias de la Computación, UniSociesc (en curso)", "Técnico en Desarrollo de Sistemas, SENAI"],
  it: ["Informatica, UniSociesc (in corso)", "Diploma tecnico in Sviluppo di Sistemi, SENAI"],
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

mkdirSync("cv", { recursive: true });
for (const [l, d] of Object.entries(T)) {
  const h = H[l];
  const job = (j) => `<article><h3>${esc(j[0])}</h3><p class="w">${esc(j[1])} · ${esc(j[2])}</p><p>${esc(j[3])}</p>${
    j[4] ? `<ul>${j[4].map((r) => `<li><b>${esc(r[0])}:</b> ${esc(r[1])}</li>`).join("")}</ul>` : ""
  }</article>`;
  const html = `<!doctype html><html lang="${l}"><meta charset="utf-8"><title>Luigi Bertoldi, ${h.cv}</title><style>
@font-face{font-family:A;src:url(data:font/woff2;base64,${font});font-weight:100 900;font-stretch:62% 125%}
@page{size:A4;margin:15mm 17mm}*{margin:0;padding:0;box-sizing:border-box}
body{font:10.6pt/1.42 A,sans-serif;color:#101214}
h1{font-size:27pt;font-weight:800;font-stretch:112%;letter-spacing:-.02em;line-height:1}
.r{font-size:12.5pt;font-weight:600;margin-top:5px;color:#1d4dff}.k{margin-top:5px}a{color:inherit}
h2{font-size:13pt;font-weight:800;font-stretch:108%;margin:17px 0 7px;border-top:2px solid #101214;padding-top:8px;break-after:avoid}
h3{font-size:11.4pt;font-weight:750}.w{font-weight:600;color:#454b51}
article{margin-bottom:11px;break-inside:avoid}ul{margin:4px 0 0 15px}li{margin-top:2px;break-inside:avoid}
</style><h1>Luigi Bertoldi</h1><p class="r">${esc(d.role)}</p>
<p class="k">Blumenau, SC, Brasil · <a href="mailto:luigigbertoldi@gmail.com">luigigbertoldi@gmail.com</a> · <a href="https://www.linkedin.com/in/luigibertoldi">linkedin.com/in/luigibertoldi</a> · <a href="https://github.com/LuigiBertoldi">github.com/LuigiBertoldi</a> · <a href="https://luigibertoldi.github.io/?l=${l}">luigibertoldi.github.io</a></p>
<p style="margin-top:10px">${esc(d.ct_p)}</p>
<h2>${h.ca}</h2><ul>${[3, 2, 1, 0].map((n) => `<li><b>${esc(d.cases[n][0].replace(/\.?$/, "."))}</b> ${esc(d.cases[n][4])}</li>`).join("")}</ul>
<h2>${esc(d.ex_h)}</h2>${d.jobs.map(job).join("")}
<h2>${h.sk}</h2><ul>${d.skills.map((s) => `<li><b>${esc(s[0])}:</b> ${esc(s[1])}</li>`).join("")}</ul>
<h2>${esc(d.pj_h)}</h2><ul>${d.pj.map((p) => `<li><b>${esc(p[0])}.</b> ${esc(p[1])}</li>`).join("")}</ul>
<h2>${h.ed}</h2><ul>${ED[l].map((e) => `<li>${esc(e)}</li>`).join("")}</ul>
<h2>${h.la}</h2><p>${d.langs.map((x) => `${esc(x[0])} (${esc(x[1])})`).join(", ")}</p></html>`;
  const tmp = resolve(`cv/_${l}.html`);
  writeFileSync(tmp, html);
  execFileSync(chrome, [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--print-to-pdf=${resolve(`cv/luigi-bertoldi-${l}.pdf`)}`,
    `file://${tmp}`,
  ], { stdio: "ignore" });
  rmSync(tmp);
  console.log(`cv/luigi-bertoldi-${l}.pdf`);
}
