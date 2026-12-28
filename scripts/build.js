// Junta codigo, fonte e foto em um unico index.html, sem depender de CDN.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { build } from "esbuild";
import { T } from "../src/texts.js";

const base64 = (path) => readFileSync(path).toString("base64");

const { outputFiles } = await build({
  entryPoints: ["src/main.js"],
  bundle: true,
  minify: true,
  target: "es2020",
  loader: { ".webp": "dataurl" },
  write: false,
});

const font = "node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2";
const photo = readdirSync("src").find((f) => f.startsWith("foto."));
const type = photo.endsWith("webp") ? "webp" : "jpeg";
const script = outputFiles[0].text.replaceAll("</script", "<\\/script");

// Dados para buscadores: so o que ja esta escrito no site.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Luigi Bertoldi",
  jobTitle: T.pt.jobs[0][0],
  url: "https://luigibertoldi.github.io/",
  image: "https://luigibertoldi.github.io/og.jpg",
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
  .replace("__FONT__", () => `data:font/woff2;base64,${base64(font)}`)
  .replace("__PHOTO__", () => `data:image/${type};base64,${base64(`src/${photo}`)}`)
  .replace("__JS__", () => script);

writeFileSync("index.html", html);
console.log(`index.html: ${Math.round(html.length / 1024)} KB`);
