// ── types/number.js: num, a number to type ──
// One box (a numeric keyboard on phones) and the unit after it. The typed text is read leniently
// (QZ.parseNumber): spaces and apostrophes between thousands, a decimal comma, an exponent. Right
// when within `tolerance` of `answer` (a hair more, so that 0.1 + 0.2 rounding never fails).
// Enter confirms (run.js). Score: 0 or 1.

QZ.family("num", "Numbers", 35);

// "1 000,5" -> 1000.5, "2.5e6" -> 2500000, "" or "abc" -> NaN
QZ.parseNumber = function (s) {
  var t = String(s).replace(/[\s'’  ]/g, "").replace(",", ".");
  return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t) ? parseFloat(t) : NaN;
};

QZ.type("num", {
  family: "num",
  label: "Type the number",
  render: function (q, ctx) {
    var input = QZ.el("input", "qz-num-input");
    input.type = "text";
    input.setAttribute("inputmode", "decimal");
    input.autocomplete = "off";
    input.spellcheck = false;
    input.placeholder = "?";
    input.setAttribute("aria-label", "Your answer" + (q.unit ? " (" + q.unit + ")" : ""));
    input.addEventListener("input", function () { ctx.changed(); });
    var box = QZ.el("div", "qz-num", [input, q.unit ? QZ.el("span", "qz-num-unit", [q.unit]) : null]);
    requestAnimationFrame(function () { if (!(window.matchMedia && matchMedia("(pointer:coarse)").matches)) input.focus({ preventScroll: true }); });

    function value() { return QZ.parseNumber(input.value); }
    function right() {
      var tol = q.tolerance || 0;
      return Math.abs(value() - q.answer) <= tol + 1e-9 * Math.max(1, Math.abs(q.answer));
    }

    return {
      node: box,
      ready: function () { return isFinite(value()); },
      grade: function () { return right() ? 1 : 0; },
      reveal: function (score) {
        input.readOnly = true;
        box.classList.add(score ? "is-right" : "is-wrong");
        if (!score) {
          var fix = String(q.answer) + (q.tolerance ? " (± " + q.tolerance + ")" : "") + (q.unit ? " " + q.unit : "");
          box.appendChild(QZ.el("span", "qz-num-fix", [fix]));
        }
      }
    };
  }
});
