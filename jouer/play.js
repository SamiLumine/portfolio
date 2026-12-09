/*
 * Starts Last Night (raylib compiled to WebAssembly by Emscripten) on demand.
 * The ~6 MB download only begins on click, which also lets the browser start audio.
 * Nothing is stored: the game's save code is compiled out of this web build.
 */
(function () {
  "use strict";

  var canvas = document.getElementById("canvas");
  var frame = document.getElementById("game-frame");
  var overlay = document.getElementById("game-overlay");
  var startBtn = document.getElementById("game-start");
  var restartBtn = document.getElementById("game-restart");
  var fullBtn = document.getElementById("game-fullscreen");
  var status = document.getElementById("game-status");
  var progress = document.getElementById("game-progress");
  var bar = document.getElementById("game-progress-bar");
  var touch = document.getElementById("game-touch");

  function t(key) {
    var dict = window.I18N || {};
    var table = dict[document.documentElement.lang] || dict.fr || {};
    return table[key] || (dict.fr && dict.fr[key]) || key;
  }

  // Keeping data-i18n lets main.js translate the status again on a language switch
  function say(key) {
    status.setAttribute("data-i18n", key);
    status.textContent = t(key);
  }

  if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) touch.hidden = false;

  function start() {
    if (window.Module) return; // one Emscripten runtime per page
    startBtn.hidden = true;
    progress.hidden = false;
    say("play.loading");

    window.Module = {
      canvas: canvas,
      // Emscripten reports the asset download as "Downloading data... (loaded/total)"
      setStatus: function (text) {
        var m = /\((\d+(?:\.\d+)?)\/(\d+)\)/.exec(text || "");
        if (m) bar.style.width = Math.min(100, (100 * m[1]) / m[2]) + "%";
      },
      onRuntimeInitialized: function () {
        overlay.hidden = true;
        canvas.hidden = false;
        fullBtn.disabled = false;
        canvas.focus();
        setTimeout(function () { document.title = t("play.title"); }, 0); // InitWindow renames the tab
      },
      onAbort: function () { ended("play.error"); }
    };

    var script = document.createElement("script");
    script.src = "lastnight.js";
    script.onerror = function () { ended("play.error"); };
    document.body.appendChild(script);
  }

  function ended(key) {
    if (document.fullscreenElement) document.exitFullscreen();
    canvas.hidden = true;
    overlay.hidden = false;
    startBtn.hidden = true;
    progress.hidden = true;
    fullBtn.disabled = true;
    say(key);
    restartBtn.hidden = false;
    restartBtn.focus();
  }
  window.lastNightEnded = function () { ended("play.ended"); }; // called by the game after its loop ends

  /* ---------- Keyboard ----------
   * Registered before the game's own capture listeners on window, so it runs first.
   * - Keys reach the game only while its canvas has focus; Shift+Tab always leaves it.
   * - Letters, digits and ; are sent by physical position, like the desktop build:
   *   on AZERTY the spells are A Z E and mute is M, as the controls table says. */
  var GAME_KEYS = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " ", "Tab"];
  var OTHER_CODES = { Semicolon: 186 };

  function physicalKeyCode(code) {
    var m = /^Key([A-Z])$/.exec(code);
    if (m) return m[1].charCodeAt(0);
    m = /^Digit(\d)$/.exec(code);
    if (m) return 48 + Number(m[1]);
    return OTHER_CODES[code];
  }

  function route(e) {
    var keyCode = physicalKeyCode(e.code);
    if (keyCode) Object.defineProperty(e, "keyCode", { value: keyCode });
    if (e.type === "keyup" || !window.Module) return; // releases always pass, so no key stays held; no game yet, nothing to filter
    if (document.activeElement !== canvas || (e.key === "Tab" && e.shiftKey)) {
      e.stopImmediatePropagation(); // the page keeps its normal keyboard behaviour
      return;
    }
    if (GAME_KEYS.indexOf(e.key) !== -1) e.preventDefault(); // no page scroll, Tab opens the stats
  }
  ["keydown", "keypress", "keyup"].forEach(function (type) { window.addEventListener(type, route, true); });

  startBtn.addEventListener("click", start);
  // The Emscripten runtime cannot be started twice in one page: a reload is the clean restart
  restartBtn.addEventListener("click", function () { location.reload(); });
  canvas.addEventListener("click", function () { canvas.focus(); });
  fullBtn.addEventListener("click", function () {
    if (!frame.requestFullscreen) return;
    frame.requestFullscreen().then(function () {
      canvas.focus();
      // Chrome/Edge: a short Esc reaches the game (pause), holding Esc leaves full screen. Elsewhere Esc leaves full screen.
      if (navigator.keyboard && navigator.keyboard.lock) navigator.keyboard.lock(["Escape"]).catch(function () {});
    }, function () {});
  });
  document.addEventListener("fullscreenchange", function () {
    if (!document.fullscreenElement && navigator.keyboard && navigator.keyboard.unlock) navigator.keyboard.unlock();
  });
})();
