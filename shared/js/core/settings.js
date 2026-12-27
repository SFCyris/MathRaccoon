/*!
 * settings.js — the one place that changes a setting: saves it, applies it
 * (body classes, locale, music, reading aloud) and tells whoever listens, so the
 * buttons at the top and the parent page always agree.
 *
 *   MR.Settings.set({ musicOn: true })
 *   MR.Settings.onChange(fn)   — fn() after every change
 */
(function () {
  const S = window.MR.Storage;
  const Str = window.MR.Strings;
  const Audio = window.MR.Audio;
  const listeners = [];

  function apply() {
    const s = S.getSettings();
    document.body.classList.toggle("calm-mode",     !!s.calmMode);
    document.body.classList.toggle("high-contrast", !!s.highContrast);
    document.body.classList.toggle("voice-on",      !!s.voiceOn);
    if (s.locale && Str) Str.setLocale(s.locale);
  }

  function set(patch) {
    const next = S.setSettings(patch);
    apply();
    if ("musicOn" in patch) { if (next.musicOn) Audio.startMusic(); else Audio.stopMusic(); }
    if ("voiceOn" in patch) { if (next.voiceOn) Audio.readScreen(); else Audio.stopVoice(); }
    if ("volume"  in patch) Audio.setVolume(next.volume);
    listeners.forEach((fn) => fn(next));
    return next;
  }

  function toggleCalm()        { return set({ calmMode:     !S.getSettings().calmMode     }); }
  function toggleHighContrast(){ return set({ highContrast: !S.getSettings().highContrast }); }

  window.MR = window.MR || {};
  window.MR.Settings = { apply, set, toggleCalm, toggleHighContrast, onChange: (fn) => listeners.push(fn) };
})();
