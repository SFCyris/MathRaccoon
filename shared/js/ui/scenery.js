/*!
 * ui/scenery.js — the Hidden Valley behind every page.
 *
 * Three depths: sky + drifting clouds, a far hillside, and a near meadow with a
 * few animals. All of it is decoration, so it steps back when it could compete
 * with the maths:
 *   body.lesson-focus → veiled, still, animals gone (see theme3d.css)
 *   body.calm-mode    → still and pale
 *   body.high-contrast→ hidden
 *
 * Usage:
 *   MR.Scenery.mount()  → inject into #background-scene
 */
(function () {
  const CLOUDS = [
    { n: 1, top: "5%",  w: 260, speed: 150, delay: -20 },
    { n: 2, top: "13%", w: 190, speed: 190, delay: -110 },
    { n: 3, top: "2%",  w: 320, speed: 210, delay: -160 },
    { n: 2, top: "22%", w: 150, speed: 240, delay: -60 },
  ];
  // Grounded animals stand in the page margins, never behind the content.
  const ANIMALS = [
    { id: "baby-bunny", css: "left:2.5%;bottom:5%;width:118px" },
    { id: "baby-fawn",  css: "left:9.5%;bottom:17%;width:92px" },
    { id: "baby-fox",   css: "right:2.5%;bottom:6%;width:124px" },
  ];

  function mount(container) {
    container = container || document.getElementById("background-scene");
    if (!container) return;
    const Art = window.MR.Art;
    // A small screen gets the small pictures, and no animals: theme3d.css hides
    // them below this width, so there is no reason to load them.
    const roomy = window.matchMedia("(min-width: 1421px)");
    const size = Math.max(window.innerWidth, window.innerHeight * 16 / 9) * (window.devicePixelRatio || 1) > 1500 && window.innerWidth > 700 ? "" : "-small";
    const animals = () => {
      if (!roomy.matches || container.querySelector(".bg-animal")) return;
      container.querySelector(".bg-veil").insertAdjacentHTML("beforebegin",
        ANIMALS.map((a, i) => `<div class="bg-animal" style="${a.css};animation-delay:${-i * 1.7}s">${Art.img(a.id)}</div>`).join("") +
        `<div class="bg-flyer">${Art.img("baby-butterfly")}</div>`);
    };
    container.innerHTML = `
      ${CLOUDS.map((c) => `<img class="bg-cloud" src="${Art.url(`cloud-${c.n}`)}" alt=""
        style="top:${c.top};width:${c.w}px;animation-duration:${c.speed}s;animation-delay:${c.delay}s"/>`).join("")}
      <img class="bg-layer bg-far"  src="${Art.url("valley-back" + size)}"  alt=""/>
      <img class="bg-layer bg-near" src="${Art.url("valley-front" + size)}" alt=""/>
      <div class="bg-veil"></div>`;
    animals();
    roomy.addEventListener("change", animals);
  }

  window.MR = window.MR || {};
  window.MR.Scenery = { mount };
})();
