// Picture viewer, terminal mode and the optional email button.
// EMAIL: the address behind both Email buttons and the terminal; empty hides them. The PDF line is in index.html.
{
const EMAIL = "mao-huynh.embedded@outlook.com";

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const text = el => (el ? el.textContent.replace(/\s+/g, " ").trim() : "");

// ---------- Email ----------
if (EMAIL) $$("[data-email]").forEach(a => { a.href = "mailto:" + EMAIL; a.hidden = false; });

// ---------- Picture viewer ----------
const zoom = $("#zoom");
const zoomBody = zoom.querySelector(".zoom-body");

function openFig(fig) {
  const copy = fig.cloneNode(true);
  copy.removeAttribute("tabindex");
  zoomBody.replaceChildren(copy);
  zoom.showModal();
}
$$(".main .fig").forEach(fig => {
  fig.setAttribute("role", "button");
  fig.addEventListener("click", () => openFig(fig));
  fig.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openFig(fig); }
  });
});
zoom.addEventListener("click", e => { if (e.target === zoom || e.target.closest("[data-close]")) zoom.close(); });

// ---------- Terminal ----------
const term = $("#term");
const out = $("#term-out");
const input = $("#term-in");
const history = [];
let hpos = 0;

const vi = () => document.documentElement.lang === "vi";
const T = {
  hello: ["Mao Huynh, embedded software engineer. Type help to list commands.",
          "Mao Huynh, kỹ sư phần mềm nhúng. Gõ help để xem các lệnh."],
  unknown: ["command not found: ", "không có lệnh: "],
  help: [
`help         list commands
whoami       who I am
about        short summary
experience   where I have worked
projects     what I have built
skills       skills by area
contact      how to reach me
pdf          download the CV as PDF
lang en|vi   switch language
sudo hire-me you know what to do
clear        clear the screen
exit         close the terminal`,
`help         danh sách lệnh
whoami       tôi là ai
about        tóm tắt ngắn
experience   các nơi đã làm
projects     những gì tôi đã làm ra
skills       kỹ năng theo nhóm
contact      cách liên hệ
pdf          tải CV dạng PDF
lang en|vi   đổi ngôn ngữ
sudo hire-me bạn biết phải làm gì rồi
clear        xoá màn hình
exit         đóng terminal`],
  hire: ["Permission granted. Opening LinkedIn...", "Đã cấp quyền. Đang mở LinkedIn..."]
};
const t = k => T[k][vi() ? 1 : 0];

function print(str, cls) {
  const line = document.createElement("div");
  if (cls) line.className = cls;
  line.textContent = str;
  out.append(line);
  out.scrollTop = out.scrollHeight;
}
function printLink(label, href) {
  const line = document.createElement("div");
  line.append(label + " ");
  const a = document.createElement("a");
  a.href = href; a.textContent = href.replace(/^mailto:/, ""); a.target = "_blank"; a.rel = "noopener";
  line.append(a);
  out.append(line);
}

const COMMANDS = {
  help: () => print(t("help")),
  whoami: () => {
    print(`${text($("h1"))}, ${text($(".role"))}`);
    print(text($(".loc")), "dim");
    $$(".facts div").forEach(d => print(`  ${text(d.querySelector("dt"))}: ${text(d.querySelector("dd"))}`));
  },
  about: () => $$(".lede, #about > p").forEach(p => print(text(p) + "\n")),
  experience: () => $$(".job").forEach(j => {
    print(`${text(j.querySelector(".when"))}  ${text(j.querySelector("h3"))}`, "cmd");
    print(`  ${text(j.querySelector(".title"))}`);
    print(`  ${text(j.querySelector(".hook"))}\n`, "dim");
  }),
  projects: () => $$(".row").forEach(p => {
    const h = p.querySelector("h3");
    if (!h) return;
    print(`* ${text(h)}  (${text(p.querySelector(".kind"))})`, "cmd");
    const d = p.querySelector(".desc");
    if (d) print(`  ${text(d)}`);
    const m = [...p.querySelectorAll(".metrics li")].map(li => `${text(li.querySelector("b"))} ${text(li.querySelector("span"))}`);
    if (m.length) print(`  ${m.join("  |  ")}`, "dim");
    print("");
  }),
  skills: () => $$(".skill").forEach(s => {
    print(text(s.querySelector("h3")), "cmd");
    print(`  ${text(s.querySelector("p"))}`);
  }),
  contact: () => {
    printLink("LinkedIn:", "https://www.linkedin.com/in/maohuynh-embedded/");
    printLink("GitHub:  ", "https://github.com/maohuynh-embedded");
    printLink("Facebook:", "https://www.facebook.com/mao.huynh0799");
    if (EMAIL) printLink("Email:   ", "mailto:" + EMAIL);
  },
  pdf: () => { const a = $("#pdf"); print(a.getAttribute("href"), "dim"); a.click(); },
  lang: arg => {
    if (arg !== "en" && arg !== "vi") { print("lang en | lang vi"); return; }
    if (typeof setLang === "function") setLang(arg);
    print(t("hello"), "dim");
  },
  clear: () => out.replaceChildren(),
  exit: () => term.close(),
  sudo: arg => {
    if (arg !== "hire-me") { print("sudo hire-me"); return; }
    print(t("hire"));
    window.open("https://www.linkedin.com/in/maohuynh-embedded/", "_blank", "noopener");
  }
};
COMMANDS.ls = () => print("about  experience  projects  skills  contact  cv.pdf");

function run(line) {
  const raw = line.trim();
  print(`mao@profile:~$ ${raw}`, "cmd");
  if (!raw) return;
  history.push(raw); hpos = history.length;
  const [cmd, arg] = raw.toLowerCase().split(/\s+/);
  const fn = COMMANDS[cmd];
  if (fn) fn(arg); else print(t("unknown") + cmd + "  (help)");
}

$("#term-open").addEventListener("click", () => {
  term.showModal();
  if (!out.childElementCount) { print(t("hello"), "dim"); print(""); }
  input.focus();
});
$("#term-form").addEventListener("submit", e => { e.preventDefault(); run(input.value); input.value = ""; });
input.addEventListener("keydown", e => {
  if (e.key === "ArrowUp" && hpos > 0) { hpos--; input.value = history[hpos]; e.preventDefault(); }
  if (e.key === "ArrowDown") { hpos = Math.min(history.length, hpos + 1); input.value = history[hpos] || ""; e.preventDefault(); }
});
term.addEventListener("click", e => {
  if (e.target.closest("[data-close]")) term.close();
  else if (e.target === term) term.close();
  else if (!e.target.closest("a")) input.focus();
});
}

// Print and PDF: show every "Details" block, then restore what the reader had open.
{
  let closed = [];
  window.addEventListener("beforeprint", () => {
    closed = [...document.querySelectorAll("details:not([open])")];
    closed.forEach(d => { d.open = true; });
  });
  window.addEventListener("afterprint", () => { closed.forEach(d => { d.open = false; }); closed = []; });
}

// Featured cards and links such as #p-pi open the matching project row.
{
  const openRow = () => {
    const row = /^#p-\w+$/.test(location.hash) && document.querySelector(location.hash);
    if (row) { row.open = true; row.scrollIntoView(); }
  };
  document.querySelectorAll(".card").forEach(a => a.addEventListener("click", () => {
    document.querySelector(a.getAttribute("href")).open = true;
  }));
  window.addEventListener("hashchange", openRow);
  openRow();
}
