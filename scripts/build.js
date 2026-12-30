// Gera o index.html e a pasta assets/. O texto chega primeiro; fonte, fotos e 3D vem depois, do mesmo site.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { build } from "esbuild";
import { T } from "../src/texts.js";

rmSync("assets", { recursive: true, force: true });
mkdirSync("assets");
/* nome com o resumo do conteudo: o navegador guarda e so baixa de novo o que mudou */
const asset = (data, name, ext) => {
  const file = `assets/${name}-${createHash("sha256").update(data).digest("hex").slice(0, 8)}.${ext}`;
  writeFileSync(file, data);
  return file;
};

const { outputFiles } = await build({
  entryPoints: ["src/main.js"],
  bundle: true,
  minify: true,
  target: "es2020",
  loader: { ".webp": "file" },
  outdir: "assets",
  assetNames: "[name]-[hash]",
  write: false,
});

const font = "node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2";
const photo = readdirSync("src").find((f) => f.startsWith("foto."));
const js = outputFiles.find((f) => f.path.endsWith(".js"));
outputFiles.filter((f) => f !== js).forEach((f) => writeFileSync(f.path, f.contents));

/* forma e luz do corredor, geradas uma vez no Blender (scripts/corredor.py) */
for (const f of ["corredor.bin", "luz.webp", "corredor.webp"]) writeFileSync(`assets/${f}`, readFileSync(`src/corredor/${f}`));

// Dados para buscadores: so o que ja esta escrito no site.
const person = {
  "@type": "Person",
  "@id": "https://luigibertoldi.com.br/#luigi",
  name: "Luigi Bertoldi",
  givenName: "Luigi",
  familyName: "Bertoldi",
  alternateName: "Luigi Giovanni Bertoldi",
  description: "Analista de infraestrutura de TI em Blumenau, Santa Catarina, Brasil.",
  jobTitle: T.pt.jobs[0][0],
  url: "https://luigibertoldi.com.br/",
  image: "https://luigibertoldi.com.br/capa.jpg",
  address: { "@type": "PostalAddress", addressLocality: "Blumenau", addressRegion: "SC", addressCountry: "BR" },
  knowsLanguage: ["pt", "it", "en", "es"],
  knowsAbout: T.pt.skills.flatMap((s) => s[1].split(/, (?![^(]*\))/)),
  sameAs: ["https://www.linkedin.com/in/luigibertoldi", "https://github.com/LuigiBertoldi"],
};
/* diz ao buscador que esta pagina e o perfil dessa pessoa, para nao confundir com nomes parecidos */
const ld = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": "https://luigibertoldi.com.br/#site", url: "https://luigibertoldi.com.br/", name: "Luigi Bertoldi", inLanguage: "pt-BR", publisher: { "@id": person["@id"] } },
    { "@type": "ProfilePage", "@id": "https://luigibertoldi.com.br/#pagina", url: "https://luigibertoldi.com.br/", name: "Luigi Bertoldi, analista de infraestrutura de TI", isPartOf: { "@id": "https://luigibertoldi.com.br/#site" }, mainEntity: { "@id": person["@id"] } },
    person,
  ],
};

/* as areas tem sempre a mesma forma: resumo, caso, o que faço, ferramentas e um projeto */
const t = (path, tag = "p", cls = "") => `<${tag}${cls ? ` class="${cls}"` : ""} data-p="${path}"></${tag}>`;
const AREAS = [
  { id: "seg", caso: 2, sim: "hom", projeto: 4 },
  { id: "red", caso: 3, sim: "sup", projeto: 1 },
  { id: "int", caso: 4, lado: 5, caminho: true, projeto: 6 },
  { id: "nuv", caso: 0, sim: "acc", projeto: 2 },
  { id: "sup", lado: 3, projeto: 0 },
];
/* o projeto 5 tem duas figuras: o teste (na abertura) e a ferramenta (6), com o mesmo texto */
const words = (n) =>
  `<div class="txt">${t("op", "p", "op")}${t(`pj.${n}.0`, "h3")}${t(`pj.${n}.1`)}<ul data-ul="${n}"></ul>${t(`pj.${n}.2`, "p", "tl")}<p class="lks" data-lk="${n}"></p></div>`;
const project = (n) => `<article class="pj tela">
          <figure data-fig="${n}"></figure>
          ${words(n === 6 ? 5 : n)}
        </article>`;
const story = (n, sim) => `<div class="caso"${sim ? ` data-sim="${sim}"` : ""}>
              ${t(`cases.${n}.0`, "h3")}
              <dl>${[1, 2, 3, 4].map((k) => `<div>${t(`lb.${k - 1}`, "dt")}${t(`cases.${n}.${k}`, "dd")}</div>`).join("")}</dl>${
                sim ? `
              <div class="sim" data-id="${sim}"><button class="btn go1" type="button"></button><p class="say" role="status"></p><small data-t="sim"></small></div>` : ""
              }
            </div>`;
/* cada area sao tres telas inteiras: abertura, o que faço e projeto */
const area = ({ id, caso, sim, lado, caminho, projeto }) => `      <section class="ch area" id="${id}">
        <div class="abre tela${lado == null ? "" : " com"}">
          <div class="bd">
            <div class="tit"><div>${t(`ar.${id}.h`, "h2")}
            ${t(`ar.${id}.s`, "p", "sum1")}</div></div>
            ${caso == null ? words(lado) : story(caso, sim)}
          </div>
          ${lado == null ? "" : `<div class="lado pj"><figure data-fig="${lado}"></figure></div>`}
        </div>
        <div class="faz tela">
${
  caminho
    ? `          <div class="cam">
            ${t("cam_h", "h3")}
            <ol>${T.pt.cam.map((_, k) => `<li>${t(`cam.${k}.0`, "b")}${t(`cam.${k}.1`, "span")}${t(`cam.${k}.2`, "em")}</li>`).join("")}</ol>
          </div>
`
    : ""
}          <div class="lista">${t("do_h", "h3")}
          <dl>${T.pt.ar[id].do.map((_, k) => `<div>${t(`ar.${id}.do.${k}.0`, "dt")}${t(`ar.${id}.do.${k}.1`, "dd")}</div>`).join("")}</dl>
          <p class="fer">${t("tl_h", "b")} ${t(`ar.${id}.tl`, "span")}</p></div>
        </div>
        ${project(projeto)}
      </section>`;
const home = AREAS.map(({ id }) => `              <a href="#${id}">${t(`ar.${id}.h`, "b")}${t(`ar.${id}.g`, "span")}</a>`).join("\n");

// O texto em portugues ja vai escrito no HTML, para buscadores e leitores sem JavaScript.
const at = (path) => path.split(".").reduce((o, k) => o?.[k], T.pt) ?? "";
const fill = (html) =>
  html
    .replace("__AREAS__", () => AREAS.map(area).join("\n"))
    .replace("__HOME__", () => home)
    .replace(/data-t="(\w+)"([^>]*)><\/(\w+)/g, (m, k, rest, tag) => `data-t="${k}"${rest}>${T.pt[k] ?? ""}</${tag}`)
    .replace(/data-p="([\w.]+)"><\/(\w+)/g, (m, k, tag) => `data-p="${k}">${at(k)}</${tag}`);

const html = fill(readFileSync("src/page.html", "utf8"))
  .replace("__LD__", () => JSON.stringify(ld))
  .replace("__CSS__", () => readFileSync("src/style.css", "utf8"))
  .replaceAll("__FONT__", asset(readFileSync(font), "archivo", "woff2"))
  .replace("__PHOTO__", asset(readFileSync(`src/${photo}`), "luigi", photo.split(".").pop()))
  .replaceAll("__JS__", asset(js.contents, "app", "js"));

writeFileSync("index.html", html);
console.log(`index.html: ${Math.round(html.length / 1024)} KB`);
