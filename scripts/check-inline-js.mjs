import { readFileSync } from "node:fs";

const html = readFileSync("index.html", "utf8");
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
let checked = 0;
for (const [, attrs, body] of scripts) {
  if (/\bsrc\s*=/.test(attrs) || /\btype\s*=\s*["']importmap["']/.test(attrs) || !body.trim()) continue;
  try {
    new Function(body);
    checked++;
  } catch (error) {
    console.error("Inline JavaScript syntax error:", error.message);
    process.exitCode = 1;
  }
}
if (checked === 0) throw new Error("No inline JavaScript was checked");
new Function(readFileSync("sw.js", "utf8"));
const manifest = JSON.parse(readFileSync("manifest.webmanifest", "utf8"));
const sources = JSON.parse(readFileSync("data/sources.json", "utf8"));
if (!manifest.name || !Array.isArray(sources.dataSources) || sources.dataSources.length < 4) {
  throw new Error("PWA manifest or data source registry is incomplete");
}
console.log("Validated", checked, "inline script(s), manifest and", sources.dataSources.length, "data sources.");
