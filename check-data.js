// Checks data.js before anything is published.
//   node check-data.js          check the data and the page script
//   node check-data.js --daily  also require that nothing but data.js has changed
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const root = __dirname;
const daily = process.argv.includes("--daily");
const errors = [];
const fail = msg => errors.push(msg);
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const run = (code, name) => {
  const context = { URL };
  vm.runInNewContext(code + "\nthis.__out=" + name + ";", context, { timeout: 3000 });
  return context.__out;
};
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
const finish = () => {
  if (errors.length) {
    console.error("XƏTA (" + errors.length + "):\n- " + errors.join("\n- "));
    process.exit(1);
  }
};

const dataText = read("data.js");
const html = read("index.html");
let DATA;
try {
  DATA = run(dataText, "DATA");
} catch (e) {
  fail("data.js oxunmur: " + e.message);
  finish();
}

const script = (html.match(/<script>\n([\s\S]*?)<\/script>/) || [])[1];
if (!script || !html.includes('<script src="data.js"></script>')) fail("index.html: skript tapılmadı");
else {
  try {
    new Function(dataText + "\n" + script);
  } catch (e) {
    fail("səhifənin skriptində sintaksis xətası: " + e.message);
  }
}
finish();

const categories = run(html.match(/const GROUPS=\[[\s\S]*?\]\}\];/)[0], "GROUPS").flatMap(g => g.cats.map(c => c[0]));
const regions = Object.keys(run(html.match(/const RG=\{[^}]*\};/)[0], "RG"));
const trusted = read("trusted-sources.txt").split("\n").map(s => s.trim()).filter(s => s && !s.startsWith("#"));
const isTrusted = url => {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    return u.protocol === "https:" && trusted.some(d => host === d || host.endsWith("." + d));
  } catch {
    return false;
  }
};
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s || "") && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s);
const today = new Date(Date.now() + 4 * 3600e3).toISOString().slice(0, 10); // Baku
const text = v => typeof v === "string" && v.trim().length > 0;

const { asOf, window: span, items, future, outside, facts } = DATA;
if (!isDate(asOf) || asOf > today) fail("asOf tarixi səhvdir: " + asOf);
if (!span || span.to !== asOf || !isDate(span.from)) fail("window.from / window.to səhvdir");
else {
  const length = (Date.parse(span.to) - Date.parse(span.from)) / 864e5;
  if (length < 85 || length > 110) fail("əhatə dövrü təxminən 3 ay olmalıdır, indi " + length + " gündür");
}

const seenId = new Set();
const seenTitle = new Set();
for (const i of items) {
  const at = "xəbər " + (i.id || "(id yoxdur)") + ": ";
  for (const key of ["id", "co", "short", "title", "what", "summary", "impact"]) if (!text(i[key])) fail(at + key + " boşdur");
  if (seenId.has(i.id)) fail(at + "id təkrarlanır");
  if (seenTitle.has(i.title)) fail(at + "başlıq təkrarlanır");
  seenId.add(i.id);
  seenTitle.add(i.title);
  if (!isDate(i.date) || i.date > asOf) fail(at + "tarix səhvdir (" + i.date + ")");
  if (!["bank", "wallet", "other"].includes(i.type)) fail(at + "type səhvdir");
  if (!regions.includes(i.region)) fail(at + "region səhvdir");
  if (!categories.includes(i.cat)) fail(at + "kateqoriya siyahıda yoxdur (" + i.cat + ")");
  if (!["Yüksək", "Orta", "İzləmə"].includes(i.level)) fail(at + "level səhvdir");
  if (i.status !== "Təsdiqlənib") fail(at + "yalnız təsdiqlənmiş xəbər olmalıdır");
  if (i.ai !== undefined && i.ai !== true) fail(at + "ai yalnız true ola bilər");
  if (!i.source || !text(i.source.name) || !text(i.source.type)) fail(at + "mənbə natamamdır");
  else if (!isTrusted(i.source.url)) fail(at + "mənbə etibarlı siyahıda deyil (" + i.source.url + ")");
  if (/\bAI\b/.test([i.short, i.title, i.what, i.summary, i.impact].join(" "))) fail(at + "“AI” əvəzinə “süni intellekt” yazılmalıdır");
}
for (const f of future) {
  const at = "plan “" + (f.title || "?") + "”: ";
  for (const key of ["when", "co", "title", "what"]) if (!text(f[key])) fail(at + key + " boşdur");
  if (f.d !== undefined && !isDate(f.d)) fail(at + "d tarixi səhvdir");
  if (!isTrusted(f.url)) fail(at + "mənbə etibarlı siyahıda deyil (" + f.url + ")");
}
for (const o of outside) if (!isTrusted(o.url)) fail("outside: mənbə etibarlı siyahıda deyil (" + o.url + ")");

// the page refers to some news items and figures by name
for (const [, id] of script.matchAll(/\bI\("([^"]+)"\)/g)) if (!seenId.has(id)) fail("səhifənin istifadə etdiyi xəbər silinib: " + id);
for (const [, key] of script.matchAll(/\bF\.(\w+)/g)) if (facts[key] === undefined) fail("facts." + key + " silinib");

// news that was already published must stay
let previous;
try {
  previous = run(git("show", "origin/main:data.js"), "DATA");
} catch {
  previous = null;
}
if (previous) for (const i of previous.items) if (!seenId.has(i.id)) fail("əvvəl dərc olunmuş xəbər silinib: " + i.id);

if (daily) {
  try {
    const changed = git("diff", "--name-only", "origin/main").split("\n")
      .concat(git("ls-files", "--others", "--exclude-standard").split("\n"))
      .filter(Boolean);
    const extra = changed.filter(f => f !== "data.js");
    if (extra.length) fail("yalnız data.js dəyişdirilə bilər, bunlar da dəyişib: " + extra.join(", "));
  } catch (e) {
    fail("git yoxlaması alınmadı: " + e.message);
  }
}

finish();
const shown = items.filter(i => i.date >= span.from && i.date <= span.to).length;
console.log("OK: " + items.length + " xəbər (saytda görünən " + shown + "), " + future.length + " plan, " + trusted.length + " etibarlı mənbə.");
