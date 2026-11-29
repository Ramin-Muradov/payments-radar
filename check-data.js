// Checks the data files before anything is published. Nobody reviews the daily run, so this is strict.
//   node check-data.js          check the data and the page script
//   node check-data.js --daily  also require that nothing but data.js and az-data.js has changed
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const root = __dirname;
const daily = process.argv.includes("--daily");
const errors = [];
const fail = msg => errors.push(msg);
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 20e6 });
const run = (code, name) => {
  const context = {};
  vm.runInNewContext(code + "\nthis.__out=" + name + ";", context, { timeout: 3000 });
  return context.__out;
};
const finish = () => {
  if (errors.length) {
    console.error("XƏTA (" + errors.length + "):\n- " + errors.join("\n- "));
    process.exit(1);
  }
};

// a data file may contain one comment, one constant and valid JSON: no code can be smuggled in
const pureData = (file, name) => {
  const source = read(file);
  const match = source.match(new RegExp("^\\/\\*(?:(?!\\*\\/)[\\s\\S])*\\*\\/\\s*const " + name + "=\\s*([\\s\\S]*?);\\s*$"));
  if (!match) {
    fail(file + ": faylda yalnız şərh və “const " + name + "=JSON;” olmalıdır");
    return null;
  }
  try {
    return JSON.parse(match[1]);
  } catch (e) {
    fail(file + ": JSON səhvdir: " + e.message);
    return null;
  }
};

const DATA = pureData("data.js", "DATA");
const AZ = pureData("az-data.js", "AZDATA");
const html = read("index.html");
const script = (html.match(/<script>\n([\s\S]*?)<\/script>/) || [])[1];
if (!script || !html.includes('<script src="data.js"></script>') || !html.includes('<script src="az-data.js"></script>')) fail("index.html: skript tapılmadı");
finish();
try {
  new Function(read("data.js") + "\n" + read("az-data.js") + "\n" + script);
} catch (e) {
  fail("səhifənin skriptində sintaksis xətası: " + e.message);
}

// every string ends up inside the page, so markup is never allowed
const walk = (value, at) => {
  if (typeof value === "string") {
    if (/[<>]/.test(value)) fail(at + ": “<” və “>” işarələri olmaz");
    if (value.length > 1500) fail(at + ": mətn həddən artıq uzundur");
  } else if (value && typeof value === "object") for (const key of Object.keys(value)) walk(value[key], at + "." + key);
};
walk(DATA, "data");
walk(AZ, "az");

const categories = run(html.match(/const GROUPS=\[[\s\S]*?\]\}\];/)[0], "GROUPS").flatMap(g => g.cats.map(c => c[0]));
const regions = Object.keys(run(html.match(/const RG=\{[^}]*\};/)[0], "RG"));
const BLOCKED = ["facebook.com", "instagram.com", "x.com", "twitter.com", "linkedin.com", "youtube.com", "tiktok.com", "reddit.com", "t.me", "telegram.me", "medium.com", "blogspot.com", "wordpress.com", "substack.com", "wikipedia.org", "quora.com", "pinterest.com"];
const checkUrl = (url, at) => {
  if (typeof url !== "string" || !url.startsWith("https://") || /[\s"'<>`\\]/.test(url)) return fail(at + "keçid səhvdir (" + url + ")");
  let host;
  try {
    host = new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return fail(at + "keçid oxunmur");
  }
  if (BLOCKED.some(d => host === d || host.endsWith("." + d))) fail(at + "bu cür mənbə qəbul edilmir (" + host + ")");
};
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s || "") && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s);
const today = new Date(Date.now() + 4 * 3600e3).toISOString().slice(0, 10); // Baku
const text = v => typeof v === "string" && v.trim().length > 0;
const list = (v, name, min, max) => {
  if (!Array.isArray(v) || v.length < min || v.length > max) {
    fail(name + ": " + min + "–" + max + " element olmalıdır");
    return [];
  }
  return v;
};

const { asOf, window: span, items = [], future = [], outside = [], story = {} } = DATA;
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
  if (!/^[a-z0-9-]{2,60}$/.test(i.id || "")) fail(at + "id yalnız latın hərfi, rəqəm və defis ola bilər");
  if (/["\\]/.test(i.co || "")) fail(at + "şirkət adında dırnaq olmaz");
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
  if (!i.source || !text(i.source.name)) fail(at + "mənbə natamamdır");
  else {
    if (!["Şirkət açıqlaması", "Şirkətin bloqu", "Xəbər nəşri", "Press-reliz"].includes(i.source.type)) fail(at + "mənbə növü səhvdir");
    checkUrl(i.source.url, at);
  }
  if (/\bAI\b/.test([i.short, i.title, i.what, i.summary, i.impact].join(" "))) fail(at + "“AI” əvəzinə “süni intellekt” yazılmalıdır");
}
for (const f of future) {
  const at = "plan “" + (f.title || "?") + "”: ";
  for (const key of ["when", "co", "title", "what"]) if (!text(f[key])) fail(at + key + " boşdur");
  if (/["\\]/.test(f.co || "")) fail(at + "şirkət adında dırnaq olmaz");
  if (f.d !== undefined && !isDate(f.d)) fail(at + "d tarixi səhvdir");
  checkUrl(f.url, at);
}
for (const o of outside) {
  checkUrl(o.url, "outside: ");
  if (/["\\]/.test(o.co || "")) fail("outside: şirkət adında dırnaq olmaz");
}

if (!isDate(story.updated)) fail("story.updated tarixi səhvdir");
for (const t of list(story.trends, "story.trends", 3, 3)) {
  const at = "istiqamət “" + (t.title || "?") + "”: ";
  for (const key of ["tag", "title", "companies", "text"]) if (!text(t[key])) fail(at + key + " boşdur");
  if (!/^#[0-9A-Fa-f]{6}$/.test(t.color || "")) fail(at + "rəng səhvdir");
  checkUrl(t.url, at);
  for (const s of list(t.stats || [], at + "stats", 0, 4)) {
    if (typeof s.value !== "number" || !Number.isFinite(s.value) || !text(s.caption)) fail(at + "stats səhvdir");
    if (/["\\]/.test(String(s.prefix || "") + String(s.suffix || ""))) fail(at + "prefix/suffix-də dırnaq olmaz");
    if (s.decimals !== undefined && ![0, 1, 2].includes(s.decimals)) fail(at + "decimals 0, 1 və ya 2 olmalıdır");
  }
  for (const c of list(t.cards || [], at + "cards", 0, 2)) if (!text(c.label) || !text(c.title) || !text(c.caption)) fail(at + "cards səhvdir");
  for (const c of list(t.chips || [], at + "chips", 0, 4)) if (!text(c)) fail(at + "chips səhvdir");
}
for (const h of list(story.ideas, "story.ideas", 1, 4)) if (!text(h.label) || !text(h.text)) fail("story.ideas səhvdir");

// card market figures
const months = list(AZ && AZ.months, "az-data months", 25, 25);
if (!isDate(AZ && AZ.updated)) fail("az-data: updated tarixi səhvdir");
months.forEach((m, k) => {
  if (!/^\d{4}-\d{2}$/.test(m.m)) fail("az-data: ay səhvdir");
  if (k && m.m <= months[k - 1].m) fail("az-data: aylar sıra ilə deyil");
  for (const key of ["cards", "ecomV", "ecomN", "posV", "posN", "cashV", "perPos"]) if (!(m[key] > 0)) fail("az-data " + m.m + ": " + key + " səhvdir");
});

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
    const extra = changed.filter(f => f !== "data.js" && f !== "az-data.js");
    if (extra.length) fail("yalnız data.js və az-data.js dəyişdirilə bilər, bunlar da dəyişib: " + extra.join(", "));
  } catch (e) {
    fail("git yoxlaması alınmadı: " + e.message);
  }
}

finish();
const shown = items.filter(i => i.date >= span.from && i.date <= span.to).length;
console.log("OK: " + items.length + " xəbər (saytda görünən " + shown + "), " + future.length + " plan, kart statistikası " + months[months.length - 1].m + "-ə qədər.");
