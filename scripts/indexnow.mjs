import { readdir, readFile } from "node:fs/promises";
const origin = "https://anatomy.vijeron.com";
const host = new URL(origin).hostname;
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const inputs = args.filter(a => a !== "--dry-run");
if (!inputs.length || inputs.length > 100) throw Error("Provide 1–100 changed paths");
const urls = [...new Set(inputs.map(path => {
  if (!path.startsWith("/") || path.startsWith("//")) throw Error("Expected absolute local path");
  const u = new URL(path, origin);
  if (u.origin !== origin || u.search || u.hash) throw Error("Invalid URL");
  return u.href;
}))];
const files = (await readdir(new URL("../public/", import.meta.url))).filter(s => /^[a-f0-9]{32}\.txt$/.test(s));
if (files.length !== 1) throw Error("Exactly one IndexNow key file required");
const key = (await readFile(new URL("../public/" + files[0], import.meta.url), "utf8")).trim();
if (files[0] !== key + ".txt") throw Error("Invalid key file");
const keyLocation = origin + "/" + files[0];
const get = url => fetch(url, {redirect: "manual", signal: AbortSignal.timeout(20000),headers:{"User-Agent":"Anatomy-IndexNow/1.0"}});
const sm = await get(origin + "/sitemap.xml");
if (!sm.ok) throw Error("Sitemap HTTP " + sm.status);
const sitemap = new Set([...((await sm.text()).matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g))].map(m=>m[1].trim()));
for (const url of urls) {
  if (!sitemap.has(url)) throw Error("Not in sitemap: " + url);
  const r = await get(url);
  if (r.status !== 200 || /noindex/i.test(r.headers.get("x-robots-tag")??"")) throw Error("Not indexable HTTP " + r.status + ": " + url);
  const h=await r.text();
  const canonical=h.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)/i)?.[1];
  const robots=h.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)/i)?.[1]??"";
  if(canonical!==url || /noindex/i.test(robots)) throw Error("Canonical or robots mismatch: " + url);
}
console.log("Validated " + urls.length + " changed sitemap URLs.");
if (dryRun) {console.log(urls.join("\n"));process.exit(0);}
const verification=await get(keyLocation);
if(verification.status!==200 || (await verification.text()).trim()!==key) throw Error("IndexNow key not live");
const r=await fetch("https://api.indexnow.org/indexnow",{method:"POST",headers:{"Content-Type":"application/json; charset=utf-8"},body:JSON.stringify({host,key,keyLocation,urlList:urls}),signal:AbortSignal.timeout(30000)});
if(![200,202].includes(r.status)) throw Error("IndexNow HTTP " + r.status);
console.log("IndexNow received " + urls.length + " URLs, HTTP " + r.status);
