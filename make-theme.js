// Record of the move from the blue design to the corporate colours (2026-12-01).
// index.html now has these colours; the blue version is in git history (commit f703f02).
// On a page that is already recoloured this script does nothing.
const fs = require("fs");
const path = require("path");

// every colour of the blue design and what it becomes
const HEX = {
  // brand and text
  "#1E6FE8": "#FF0038", "#1556C0": "#D40030", "#38BDF8": "#FF5C7C", "#123F8C": "#8C0022",
  "#0A2540": "#1E2938", "#52667F": "#667085", "#3D536B": "#3A4151", "#CFE3F7": "#E6E6EA",
  // company types: banks red (above), e-wallets dark, other companies grey
  "#0E9F8E": "#1E2938", "#6D5BD0": "#868C9B", "#4B3DA8": "#4A5060", "#E6E1FA": "#ECEDF1",
  // regions on the globe
  "#1C7ED6": "#FF0038", "#2F9E44": "#1E2938", "#7048E8": "#FF7A90", "#E8590C": "#8C0022",
  "#D6336C": "#C2185B", "#E69500": "#F5A3B1", "#8D5524": "#868C9B",
  // pale blue surfaces become neutral greys, highlighted ones a touch of pink
  "#F2F8FF": "#F7F7F9", "#F7FBFF": "#FAFAFB", "#F7FAFE": "#FAFAFB", "#E8F4FF": "#F4F4F6", "#EAF5FF": "#F5F5F7",
  "#E1EFFE": "#F1F1F3", "#F5F9FE": "#F7F7F9", "#E6F0FB": "#EDEDF0", "#EAF2FB": "#EFEFF2", "#EEF5FD": "#F2F2F4",
  "#EAF0F7": "#EFEFF2", "#E3EEFA": "#ECECEF", "#F6FBFF": "#FFFFFF", "#C4DFFB": "#E9E9EE", "#DCE8F5": "#E4E4E9",
  "#EEF6FF": "#FFF2F4", "#E6F1FF": "#FFE9EE", "#E4F1FF": "#FFF0F3", "#DFEBFF": "#FFE3E9",
  "#D6E8FF": "#FFD9E1", "#D6E8FA": "#FFD9E1", "#CFE6FF": "#FFD6DE", "#CFE0FF": "#FFD6DE", "#BFE9FF": "#FFC2CE", "#9ED2FF": "#FF9FB0",
  "#BBD6F2": "#D9D9DF", "#9DB8D6": "#B9BCC4", "#C7D8EC": "#D6D6DC", "#8CA3BD": "#A6A9B3", "#7F93AD": "#9A9EA8",
};
const RGB = {
  "30,111,232": "255,0,56", "56,189,248": "255,92,124", "21,86,192": "212,0,48", "10,37,64": "30,41,56",
  "207,227,247": "230,230,234", "242,248,255": "247,247,249",
};
// the corporate look is flat red, not a gradient
const EXTRA = `
/* korporativ */
.btn.pri,.logo b,.slogan b{background:#FF0038}
.grad{background:none;-webkit-background-clip:border-box;background-clip:border-box;color:#FF0038}
`;

const root = __dirname;
let html = fs.readFileSync(path.join(root, "index.html"), "utf8");
if (!html.toUpperCase().includes("#1E6FE8")) {
  console.log("index.html already has the corporate colours: nothing to do");
  process.exit(0);
}
html = html.replace(/#[0-9a-fA-F]{6}(?![0-9a-zA-Z_-])/g, m => HEX[m.toUpperCase()] || m);
// colours with an alpha suffix added by the script, e.g. "#1E6FE81F"
html = html.replace(/#[0-9a-fA-F]{8}(?![0-9a-zA-Z_-])/g, m => (HEX[m.slice(0, 7).toUpperCase()] ? HEX[m.slice(0, 7).toUpperCase()] + m.slice(7) : m));
html = html.replace(/(rgba?\()\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/g, (m, head, r, g, b) => (RGB[[r, g, b].join(",")] ? head + RGB[[r, g, b].join(",")] : m));
html = html.replace("</style>", EXTRA + "</style>");
html = html.replace(/<title>[^<]*<\/title>/, "<title>Payments Radar · korporativ rənglər (sınaq)</title>");
fs.writeFileSync(path.join(root, "korporativ.html"), html);
console.log("korporativ.html written");
