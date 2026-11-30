// The three main directions are the categories with the most news in the coverage window.
// Ties: more news from leading companies (COVERAGE.md) first, then the more recent news.
//   node top-categories.js    prints the three and their news
const fs = require("fs");
const path = require("path");

function topCategories(DATA, root) {
  const leaders = fs.readFileSync(path.join(root, "COVERAGE.md"), "utf8")
    .split("\n")
    .filter(line => line && !line.startsWith("#") && !line.startsWith("Bu siyahı"))
    .flatMap(line => line.split(","))
    .map(name => name.replace(/\(.*?\)/g, "").split(" və ")[0].trim().toLowerCase())
    .filter(name => name.length > 1);
  const isLeader = item => leaders.some(name => item.co.toLowerCase().includes(name));
  // our own companies are not shown on the site: the pattern lives in the page
  const own = new RegExp(fs.readFileSync(path.join(root, "index.html"), "utf8").match(/const OWN=\/(.+)\/i;/)[1], "i");
  const inWindow = DATA.items.filter(i => !own.test(i.co) && i.date >= DATA.window.from && i.date <= DATA.window.to);
  const groups = new Map();
  for (const item of inWindow) groups.set(item.cat, (groups.get(item.cat) || []).concat(item));
  return [...groups]
    .map(([cat, list]) => ({
      cat,
      list: list.sort((a, b) => b.date.localeCompare(a.date)),
      leading: list.filter(isLeader).length,
      total: inWindow.length,
    }))
    .sort((a, b) => b.list.length - a.list.length || b.leading - a.leading || b.list[0].date.localeCompare(a.list[0].date))
    .slice(0, 3);
}

module.exports = topCategories;

if (require.main === module) {
  const DATA = new Function(fs.readFileSync(path.join(__dirname, "data.js"), "utf8") + ";return DATA")();
  for (const t of topCategories(DATA, __dirname)) {
    console.log("\n## " + t.cat + " — " + t.list.length + " / " + t.total + " (aparıcı şirkətlər: " + t.leading + ")");
    for (const i of t.list) console.log(i.date.slice(5), "|", i.co, "|", i.short, "|", i.source.url);
  }
}
