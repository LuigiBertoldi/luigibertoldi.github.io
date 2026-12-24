// Junta codigo, fonte e foto em um unico index.html, sem depender de CDN.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { build } from "esbuild";

const base64 = (path) => readFileSync(path).toString("base64");

const { outputFiles } = await build({
  entryPoints: ["src/main.js"],
  bundle: true,
  minify: true,
  target: "es2020",
  write: false,
});

const font = "node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2";
const photo = readdirSync("src").find((f) => f.startsWith("foto."));
const type = photo.endsWith("webp") ? "webp" : "jpeg";
const script = outputFiles[0].text.replaceAll("</script", "<\\/script");

const html = readFileSync("src/page.html", "utf8")
  .replace("__FONT__", () => `data:font/woff2;base64,${base64(font)}`)
  .replace("__PHOTO__", () => `data:image/${type};base64,${base64(`src/${photo}`)}`)
  .replace("__JS__", () => script);

writeFileSync("index.html", html);
console.log(`index.html: ${Math.round(html.length / 1024)} KB`);
