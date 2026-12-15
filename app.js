"use strict";

const $ = (id) => document.getElementById(id);
const topicEl = $("topic");
const categoryEl = $("category");
const scriptEl = $("script");

function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 1800);
}

async function copyText(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    toast(message);
  } catch {
    toast("Copy nahi hua — text select karke copy karo");
  }
}

// Theme (saved locally)
if (localStorage.getItem("reelkit-theme") === "light") document.body.classList.add("light");
$("themeToggle").addEventListener("click", () => {
  const light = document.body.classList.toggle("light");
  localStorage.setItem("reelkit-theme", light ? "light" : "dark");
  $("themeToggle").textContent = light ? "☀️" : "🌙";
});

// Hooks
$("makeHooks").addEventListener("click", () => {
  const hooks = window.ReelKit.generateHooks(topicEl.value, categoryEl.value);
  const list = $("hooks");
  list.innerHTML = "";
  for (const hook of hooks) {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = hook;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Copy";
    btn.addEventListener("click", () => copyText(hook, "Hook copy ho gaya"));
    li.append(span, btn);
    list.appendChild(li);
  }
});

// Caption
$("makeCaption").addEventListener("click", () => {
  $("caption").value = window.ReelKit.generateCaption({
    topic: topicEl.value,
    category: categoryEl.value,
    cta: $("cta").value
  });
});
$("copyCaption").addEventListener("click", () => {
  if ($("caption").value) copyText($("caption").value, "Caption copy ho gaya");
  else toast("Pehle caption banao");
});

// Script timer + autosave
scriptEl.value = localStorage.getItem("reelkit-script") || "";
function updateFit() {
  localStorage.setItem("reelkit-script", scriptEl.value);
  const fitEl = $("fit");
  if (!scriptEl.value.trim()) {
    fitEl.textContent = "Script likhte hi timing dikhegi.";
    fitEl.className = "fit";
    return;
  }
  const fit = window.ReelKit.scriptFit(scriptEl.value, Number($("target").value));
  const verdict = {
    perfect: "✅ Perfect length hai",
    short: "⚠️ Thodi chhoti hai — kuch points aur jodo",
    long: "⚠️ Thodi lambi hai — kuch lines kaato"
  }[fit.status];
  fitEl.textContent = `${fit.words} shabd · lagbhag ${fit.seconds} second · target ${fit.targetSeconds} second — ${verdict}`;
  fitEl.className = "fit " + fit.status;
}
scriptEl.addEventListener("input", updateFit);
$("target").addEventListener("change", updateFit);
updateFit();

// Teleprompter
const prompter = $("prompter");
let scrolling = false;
let rafId = null;
function scrollStep() {
  if (!scrolling) return;
  prompter.scrollTop += Number($("prompterSpeed").value) * 0.35;
  rafId = requestAnimationFrame(scrollStep);
}
function setScrolling(on) {
  scrolling = on;
  $("prompterToggle").textContent = on ? "⏸ Ruko" : "▶ Chalao";
  if (on) scrollStep();
  else if (rafId) cancelAnimationFrame(rafId);
}
$("openPrompter").addEventListener("click", () => {
  if (!scriptEl.value.trim()) {
    toast("Pehle script likho");
    return;
  }
  $("prompterText").textContent = scriptEl.value;
  prompter.hidden = false;
  prompter.scrollTop = 0;
  setScrolling(true);
});
$("prompterToggle").addEventListener("click", () => setScrolling(!scrolling));
$("prompterClose").addEventListener("click", () => {
  setScrolling(false);
  prompter.hidden = true;
});
