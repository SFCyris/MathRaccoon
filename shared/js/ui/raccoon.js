/*!
 * ui/raccoon.js — Math Raccoon mascot. Trademark: Math Raccoon™. See NOTICE.md.
 *
 * The mascot is a rendered 3D sprite (assets/art/raccoon-*.webp).
 * Expressions: "happy" (default), "cheer", "think", "wave", "reading", "head"
 * Usage:
 *   MR.Raccoon.render("think", { size: 72 })  → "<img …>" string
 *   MR.Raccoon.mount(target, "happy")         → inject & return the <img>
 */
(function () {
  const POSES = ["happy", "cheer", "think", "wave", "reading", "head"];

  function render(expr = "happy", opts = {}) {
    const pose = POSES.includes(expr) ? expr : "happy";
    return window.MR.Art.img(`raccoon-${pose}`, { size: opts.size || 160, cls: `raccoon-art is-${pose}` });
  }

  function mount(target, expr, opts) {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (!el) return null;
    el.innerHTML = render(expr, opts);
    return el.firstElementChild;
  }

  window.MR = window.MR || {};
  window.MR.Raccoon = { render, mount };
})();
