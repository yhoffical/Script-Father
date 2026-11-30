const LINE1 = "HAHAHA why did you come in here?";
const LINE2 = "You can't see a single line of my script 😂";

const app = document.getElementById("app");
const toastEl = document.getElementById("toast");

const LOCK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.3"/></svg>`;
const CODE = `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 18l6-6-6-6"/><path d="M8 6l-6 6 6 6"/></svg>`;

const PAGE_CSS = `body{margin:0;min-height:100vh;display:grid;place-items:center;background:#07070c;color:#fff;font-family:system-ui,sans-serif;overflow:hidden}
body:before,body:after{content:"";position:fixed;width:46vmax;height:46vmax;border-radius:50%;filter:blur(100px);opacity:.42;animation:f 12s ease-in-out infinite alternate}
body:before{background:#6c5ce7;top:-16vmax;left:-12vmax}
body:after{background:#ff4d8d;bottom:-20vmax;right:-14vmax;animation-delay:-6s}
@keyframes f{to{transform:translate(8vmax,6vmax) scale(1.15)}}
.c{position:relative;z-index:1;width:min(620px,90vw);padding:44px 32px;text-align:center;border-radius:28px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);backdrop-filter:blur(20px);box-shadow:0 30px 80px rgba(0,0,0,.55);animation:u .9s cubic-bezier(.2,.9,.2,1) both}
@keyframes u{from{opacity:0;transform:translateY(40px) scale(.95)}}
.b{display:inline-block;padding:7px 16px;border-radius:99px;font-size:12px;font-weight:700;letter-spacing:.28em;color:#ff7a9c;background:rgba(255,77,141,.1);border:1px solid rgba(255,77,141,.3);animation:p 1.8s infinite}
@keyframes p{50%{box-shadow:0 0 26px rgba(255,77,141,.55)}}
h1{margin:24px 0 12px;font-size:clamp(24px,5.4vw,40px);line-height:1.25;font-weight:800;background:linear-gradient(90deg,#a29bfe,#ff4d8d,#3ea6ff,#a29bfe);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:g 5s linear infinite}
@keyframes g{to{background-position:300% 0}}
p{margin:0;color:#c4c4d6;font-size:clamp(16px,3.4vw,21px);animation:u 1s .5s both}
.l{height:4px;margin-top:30px;border-radius:9px;background:rgba(255,255,255,.08);overflow:hidden}
.l i{display:block;height:100%;width:40%;background:linear-gradient(90deg,#6c5ce7,#ff4d8d);animation:s 2.2s ease-in-out infinite}
@keyframes s{from{transform:translateX(-100%)}to{transform:translateX(260%)}}`;

function pageHtml() {
  return `<div class="c"><span class="b">ACCESS DENIED</span><h1>${LINE1}</h1><p>${LINE2}</p><div class="l"><i></i></div></div>`;
}

function buildFile(luaCode) {
  const payload = JSON.stringify({ css: PAGE_CSS, html: pageHtml() });
  return (
    `--[[<meta charset="utf-8"><title>Access Denied</title>` +
    `<script>addEventListener("DOMContentLoaded",function(){var d=${payload};var s=document.createElement("style");s.textContent=d.css;document.head.appendChild(s);document.body.innerHTML=d.html})</script><!-- ]]\n` +
    luaCode +
    `\n--[[ --> ]]\n`
  );
}

function toast(text) {
  toastEl.textContent = text;
  toastEl.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function typeText(el, text, speed = 45) {
  el.textContent = "";
  let i = 0;
  const chars = Array.from(text);
  const tick = () => {
    if (i >= chars.length) return;
    el.textContent += chars[i++];
    setTimeout(tick, speed + Math.random() * 40);
  };
  setTimeout(tick, 700);
}

function showDenied() {
  app.innerHTML = `
    <section class="card denied">
      <div class="lock">${LOCK}</div>
      <span class="badge">ACCESS DENIED</span>
      <h1 class="glitch" data-text="${LINE1}">${LINE1}</h1>
      <p class="typed" id="typed"></p>
      <div class="bar"><i></i></div>
    </section>`;
  typeText(document.getElementById("typed"), LINE2);
}

function showAdder() {
  app.innerHTML = `
    <section class="card">
      <div class="head">
        <div class="ico">${CODE}</div>
        <div><h2>Add Script</h2><small>Generate a hidden raw link</small></div>
      </div>
      <label>SCRIPT NAME</label>
      <input id="name" placeholder="example: mygame" autocomplete="off">
      <label>LUA CODE</label>
      <textarea id="code" placeholder="paste your script here" spellcheck="false"></textarea>
      <div class="row"><button id="gen">Generate</button></div>
      <div id="out"></div>
    </section>`;

  document.getElementById("gen").onclick = generate;
}

function generate() {
  const name = document.getElementById("name").value.trim().replace(/[^a-zA-Z0-9_-]/g, "") || "script";
  const code = document.getElementById("code").value;

  if (!code.trim()) return toast("Paste a script first");
  if (code.includes("-->")) return toast("Remove '-->' from your script");

  const content = buildFile(code);
  const base = location.href.split("#")[0].replace(/[^/]*$/, "");
  const url = `${base}scripts/${name}.html`;
  const loader = `loadstring(game:HttpGet("${url}"))()`;

  const out = document.getElementById("out");
  out.innerHTML = `
    <div class="result">
      <div class="step"><b>1</b><span>Download the file and upload it to <strong>scripts/${name}.html</strong> in your repo</span></div>
      <div class="step"><b>2</b><span>Run this in Delta</span></div>
      <code id="loader"></code>
      <div class="row">
        <button id="dl">Download file</button>
        <button id="cp" class="ghost">Copy loader</button>
      </div>
    </div>`;

  document.getElementById("loader").textContent = loader;

  document.getElementById("dl").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([content], { type: "text/html" }));
    a.download = name + ".html";
    a.click();
    toast("File downloaded");
  };

  document.getElementById("cp").onclick = () => {
    navigator.clipboard.writeText(loader).then(() => toast("Loader copied"));
  };

  toast("Generated");
}

function render() {
  if (location.hash === "#addScript") showAdder();
  else showDenied();
}

addEventListener("mousemove", (e) => {
  const x = e.clientX / innerWidth - 0.5;
  const y = e.clientY / innerHeight - 0.5;
  document.documentElement.style.setProperty("--mx", x.toFixed(3));
  document.documentElement.style.setProperty("--my", y.toFixed(3));
});

addEventListener("hashchange", render);
render();
