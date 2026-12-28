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
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Luigi Bertoldi",
  jobTitle: T.pt.jobs[0][0],
  url: "https://luigibertoldi.com.br/",
  image: "https://luigibertoldi.com.br/capa.jpg",
  worksFor: { "@type": "Organization", name: "Paytrack" },
  address: { "@type": "PostalAddress", addressLocality: "Blumenau", addressRegion: "SC", addressCountry: "BR" },
  knowsLanguage: ["pt", "it", "en", "es"],
  knowsAbout: T.pt.skills.flatMap((s) => s[1].split(", ")),
  sameAs: ["https://www.linkedin.com/in/luigibertoldi", "https://github.com/LuigiBertoldi"],
};

// O texto em portugues ja vai escrito no HTML, para buscadores e leitores sem JavaScript.
const fill = (html) =>
  html
    .replace(/data-t="(\w+)"([^>]*)><\/(\w+)/g, (m, k, rest, tag) => `data-t="${k}"${rest}>${T.pt[k] ?? ""}</${tag}`)
    .replace(/data-c="(\d)"([\s\S]*?)<\/section>/g, (m, n, body) => {
      const c = T.pt.cases[n];
      return `data-c="${n}"${body
        .replace("<h2></h2>", `<h2>${c[0]}</h2>`)
        .replace('<p class="p1"></p>', `<p class="p1">${c[1]} ${c[2]}</p>`)
        .replace('<p class="p2"></p>', `<p class="p2">${c[3]}</p>`)
        .replace('<p class="res2"></p>', `<p class="res2">${c[4]}</p>`)}</section>`;
    });

const html = fill(readFileSync("src/page.html", "utf8"))
  .replace("__LD__", () => JSON.stringify(person))
  .replace("__CSS__", () => readFileSync("src/style.css", "utf8"))
  .replaceAll("__FONT__", asset(readFileSync(font), "archivo", "woff2"))
  .replace("__PHOTO__", asset(readFileSync(`src/${photo}`), "luigi", photo.split(".").pop()))
  .replaceAll("__JS__", asset(js.contents, "app", "js"));

writeFileSync("index.html", html);
console.log(`index.html: ${Math.round(html.length / 1024)} KB`);
