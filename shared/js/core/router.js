/*!
 * router.js — hash-based routing that works on file://.
 *
 * Routes:
 *   (empty) | #/          → hub
 *   #/admin               → parent admin
 *   #/<module>            → module home
 *   #/<module>/chapter/<id>  → chapter narrative + runner
 *   #/<module>/arcade/<id>   → arcade game
 *   #/<module>/teach/<id>    → teaching corner: the strategies of one topic
 *   #/<module>/teach/<id>/<strategy>  → one lesson
 *   #/rewards/<tab>       → trophies, friends, journal, critters
 */
(function () {
  const handlers = {
    hub:     null,
    admin:   null,
    module:  null,
    chapter: null,
    arcade:  null,
    teach:   null,
    rewards: null,
  };

  function parse() {
    const raw = (location.hash || "").replace(/^#\/?/, "");
    if (!raw) return { view: "hub" };
    const parts = raw.split("/").filter(Boolean);
    if (parts[0] === "admin") return { view: "admin" };
    if (parts[0] === "rewards") {
      const tab = parts[1] || "trophies";
      return { view: "rewards", tab };
    }
    const moduleId = parts[0];
    if (!parts[1]) return { view: "module", moduleId };
    const kind = parts[1];
    const id   = parts.slice(2).join("/");
    if (kind === "chapter" && id) return { view: "chapter", moduleId, id };
    if (kind === "arcade"  && id) return { view: "arcade",  moduleId, id };
    if (kind === "teach"   && id) return { view: "teach",   moduleId, id };
    return { view: "module", moduleId };
  }

  function dispatch() {
    window.MR.Audio.stopLine();   // before the new page starts to speak
    document.body.classList.remove("lesson-focus");   // a lesson switches it on again
    document.querySelectorAll("dialog[open]").forEach((d) => d.close());   // a window over the old page goes with it
    const r = parse(), at = location.hash;
    const done = (handlers[r.view] || handlers.hub)(r);
    if (location.hash === at) arrive(done === "resumed");   // else: sent on, and that page has arrived
  }

  // A new page starts at its top. Its heading names the browser tab and takes
  // the keyboard focus, so a screen reader says where the child is now.
  // A round that goes on after "Learn more" has put back both by itself.
  let first = true;
  function arrive(resumed) {
    // A game that opens on a phone has already brought its question into view.
    if (!resumed && !(window.matchMedia("(max-width: 700px)").matches && document.querySelector("#screen .game-header"))) window.scrollTo(0, 0);
    const title = document.querySelector("#screen h1, #screen h2");
    const words = title ? title.textContent.replace(/\p{Extended_Pictographic}|\uFE0F/gu, "").trim() : "";
    document.title = words && parse().view !== "hub" ? `${words} · Math Raccoon` : "Math Raccoon";
    if (title && !first && !resumed) { title.tabIndex = -1; title.focus({ preventScroll: true }); }
    first = false;
  }

  function on(view, fn) { handlers[view] = fn; }

  function go(hash) {
    if (location.hash === hash) dispatch();
    else location.hash = hash;
  }

  // For an address that cannot be opened: the other page takes its place in the
  // history. With go() the browser's Back button would lead straight back here.
  function redirect(hash) {
    history.replaceState(null, "", hash);
    dispatch();
  }

  window.addEventListener("hashchange", dispatch);

  const Router = {
    on, go, redirect, dispatch, parse,
    hubHash:     ()                  => "#/",
    adminHash:   ()                  => "#/admin",
    moduleHash:  (m)                 => `#/${m}`,
    chapterHash: (m, id)             => `#/${m}/chapter/${id}`,
    arcadeHash:  (m, id)             => `#/${m}/arcade/${id}`,
    teachHash:   (m, id, strategy)   => `#/${m}/teach/${id}${strategy ? `/${strategy}` : ""}`,
    rewardsHash: (tab)               => tab ? `#/rewards/${tab}` : "#/rewards",
  };

  window.MR = window.MR || {};
  window.MR.Router = Router;
})();
