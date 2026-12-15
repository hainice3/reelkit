"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const ReelKit = require("../src/reelkit-core.js");

test("countWords handles empty and extra whitespace", () => {
  assert.equal(ReelKit.countWords(""), 0);
  assert.equal(ReelKit.countWords("   "), 0);
  assert.equal(ReelKit.countWords("  namaste   duniya  "), 2);
  assert.equal(ReelKit.countWords(null), 0);
});

test("estimateSeconds uses speaking speed", () => {
  const seventyWords = Array(70).fill("shabd").join(" ");
  assert.equal(ReelKit.estimateSeconds(seventyWords, 140), 30);
  assert.equal(ReelKit.estimateSeconds(seventyWords), 30);
  assert.equal(ReelKit.estimateSeconds("", 140), 0);
});

test("scriptFit reports short, perfect and long scripts", () => {
  const words = (n) => Array(n).fill("shabd").join(" ");
  assert.equal(ReelKit.scriptFit(words(35), 45).status, "short");
  assert.equal(ReelKit.scriptFit(words(105), 45).status, "perfect");
  assert.equal(ReelKit.scriptFit(words(210), 45).status, "long");
});

test("generateHooks fills the topic into every template", () => {
  const hooks = ReelKit.generateHooks("ChatGPT", "ai-tech");
  assert.equal(hooks.length, 5);
  for (const hook of hooks) assert.ok(hook.includes("ChatGPT"), hook);
});

test("generateHooks falls back for unknown category and empty topic", () => {
  const hooks = ReelKit.generateHooks("", "not-a-category");
  assert.equal(hooks.length, 5);
  assert.ok(hooks[0].includes("ye topic"));
});

test("hashtagsFor returns category tags with an optional limit", () => {
  assert.ok(ReelKit.hashtagsFor("study").includes("#study"));
  assert.equal(ReelKit.hashtagsFor("study", 3).length, 3);
  assert.ok(ReelKit.hashtagsFor("unknown").includes("#ai"));
});

test("generateCaption includes topic, CTA and hashtags", () => {
  const caption = ReelKit.generateCaption({ topic: "AI tools", category: "ai-tech", cta: "free" });
  assert.ok(caption.includes("AI tools"));
  assert.ok(caption.includes("Comment karo FREE"));
  assert.ok(caption.includes("#ai"));
});

test("generateCaption can skip the CTA", () => {
  const caption = ReelKit.generateCaption({ topic: "Padhai", category: "study", cta: "" });
  assert.ok(!caption.includes("Comment karo"));
  assert.ok(caption.includes("#study"));
});
