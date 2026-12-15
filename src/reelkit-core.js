/**
 * ReelKit core — pure, dependency-free helpers for short-form creators.
 * Works in the browser (window.ReelKit) and in Node (require).
 */
(function (global) {
  "use strict";

  var CATEGORIES = {
    "ai-tech": {
      label: "AI & Tech",
      hashtags: ["#ai", "#tech", "#chatgpt", "#aitools", "#technology", "#hindi", "#reelsindia", "#techreels"]
    },
    study: {
      label: "Study & Exams",
      hashtags: ["#study", "#students", "#exam", "#studytips", "#education", "#hindi", "#reelsindia", "#motivation"]
    },
    motivation: {
      label: "Motivation",
      hashtags: ["#motivation", "#success", "#mindset", "#hindi", "#reelsindia", "#inspiration", "#discipline"]
    },
    facts: {
      label: "Facts & Knowledge",
      hashtags: ["#facts", "#knowledge", "#didyouknow", "#hindi", "#reelsindia", "#learning", "#amazingfacts"]
    },
    business: {
      label: "Business & Money",
      hashtags: ["#business", "#money", "#startup", "#entrepreneur", "#hindi", "#reelsindia", "#financetips"]
    }
  };

  var HOOK_TEMPLATES = {
    "ai-tech": [
      "{topic} use karne wale 90% log ye galti karte hain",
      "Ruko! {topic} ka ye feature tumhe koi nahi batayega",
      "Sirf 30 second me samjho {topic} asal me kaam kaise karta hai",
      "{topic} free me use karna hai? Ye tareeka try karo",
      "Maine {topic} ko 7 din test kiya, result dekh ke hairaan reh gaya"
    ],
    study: [
      "Exam se pehle {topic} aise padho, number pakke badhenge",
      "{topic} yaad nahi hota? Ye 1 trick kaam karegi",
      "Topper log {topic} aise revise karte hain",
      "Sirf 10 minute me {topic} ka pura revision",
      "{topic} me ye 3 galtiyan mat karna"
    ],
    motivation: [
      "Jab {topic} me haar manne ka mann kare, ye sun lena",
      "{topic} me safalta ka asal sach koi nahi batata",
      "Roz sirf 1% behtar bano, {topic} khud badal jayega",
      "{topic} shuru karne ka sahi time kabhi nahi aata",
      "Jo log {topic} me aage badhe, unme ye 1 aadat common thi"
    ],
    facts: [
      "Kya tumhe pata tha? {topic} ke baare me ye sach hairaan kar dega",
      "{topic} ka wo sach jo kitabon me nahi milta",
      "99% log {topic} ke baare me galat jaante hain",
      "{topic} sunke tum bhi bolonge — ye kaise ho sakta hai?",
      "30 second me {topic} ki sabse interesting baat"
    ],
    business: [
      "{topic} se paise kamane ka asal tareeka ye hai",
      "{topic} shuru karne se pehle ye 3 baatein jaan lo",
      "Chhote budget me {topic} kaise shuru karein",
      "{topic} me log paisa kyun dubate hain? Asli wajah ye hai",
      "Maine {topic} try kiya, ye seekha"
    ]
  };

  function cleanTopic(topic) {
    var t = String(topic == null ? "" : topic).trim().replace(/\s+/g, " ");
    return t || "ye topic";
  }

  function categoryOrDefault(category) {
    return Object.prototype.hasOwnProperty.call(CATEGORIES, category) ? category : "ai-tech";
  }

  function countWords(text) {
    var words = String(text == null ? "" : text).trim().split(/\s+/).filter(Boolean);
    return words.length === 1 && words[0] === "" ? 0 : words.length;
  }

  /** Estimated speaking time. Default 140 wpm suits natural Hinglish delivery. */
  function estimateSeconds(text, wordsPerMinute) {
    var wpm = Number(wordsPerMinute) > 0 ? Number(wordsPerMinute) : 140;
    return Math.round((countWords(text) / wpm) * 60);
  }

  /** How a script fits a target reel length, with a plain-language verdict. */
  function scriptFit(text, targetSeconds, wordsPerMinute) {
    var seconds = estimateSeconds(text, wordsPerMinute);
    var target = Number(targetSeconds) > 0 ? Number(targetSeconds) : 45;
    var status = "perfect";
    if (seconds < target * 0.8) status = "short";
    else if (seconds > target * 1.15) status = "long";
    return { words: countWords(text), seconds: seconds, targetSeconds: target, status: status };
  }

  function generateHooks(topic, category) {
    var cat = categoryOrDefault(category);
    var t = cleanTopic(topic);
    return HOOK_TEMPLATES[cat].map(function (tpl) {
      return tpl.replace(/\{topic\}/g, t);
    });
  }

  function hashtagsFor(category, limit) {
    var cat = categoryOrDefault(category);
    var tags = CATEGORIES[cat].hashtags.slice();
    var n = Number(limit) > 0 ? Math.min(Number(limit), tags.length) : tags.length;
    return tags.slice(0, n);
  }

  /**
   * Build a ready-to-post caption. `cta` is the comment keyword creators
   * commonly use (e.g. "FREE"); pass an empty string to skip it.
   */
  function generateCaption(options) {
    var opts = options || {};
    var topic = cleanTopic(opts.topic);
    var cat = categoryOrDefault(opts.category);
    var cta = String(opts.cta == null ? "FREE" : opts.cta).trim();
    var lines = [
      topic + " — poori jaankari is reel me hai, end tak dekho.",
      "",
      "Save kar lo taaki baad me kaam aaye, aur us dost ko bhejo jise iski sabse zyada zaroorat hai."
    ];
    if (cta) {
      lines.push("", "Comment karo " + cta.toUpperCase() + ", main details bhej dunga.");
    }
    lines.push("", hashtagsFor(cat).join(" "));
    return lines.join("\n");
  }

  var api = {
    CATEGORIES: CATEGORIES,
    countWords: countWords,
    estimateSeconds: estimateSeconds,
    scriptFit: scriptFit,
    generateHooks: generateHooks,
    hashtagsFor: hashtagsFor,
    generateCaption: generateCaption
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.ReelKit = api;
})(typeof window !== "undefined" ? window : globalThis);
