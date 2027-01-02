/* Xgo privacy-friendly aggregate counter (xgo-privacy-counter-20270102).
   Counts page/game loads in total and per day so Xgo can tell how many
   visits/plays happen. No cookies, no account, no name/email/location/
   gameplay data, no unique-visitor ID and no cross-site tracking: the
   only thing sent is a counter name (e.g. "ned-kelly-plays") to the
   Abacus counting service, which stores a name and a number. As with
   any web request, that service receives the request itself (including
   IP address and browser details) to answer it and rate-limit abuse;
   Xgo only ever sees the totals. A session flag (the value "1", no ID)
   stops refreshes in the same tab session counting again, and the
   browser Do Not Track signal is respected. Web only: this runs solely
   on xgo-australia.github.io, so the Google Play build sends nothing.
   Counts are approximate visits/plays, not unique people. */
(function () {
  try {
    if (location.hostname !== "xgo-australia.github.io") return;
    if (navigator.doNotTrack === "1" || window.doNotTrack === "1") return;
    var script = document.currentScript;
    var kind = script && script.getAttribute("data-xgo-counter");
    var base = kind === "ned-kelly" ? "ned-kelly-plays"
             : kind === "webpage" ? "webpage-visits" : null;
    if (!base || !window.fetch) return;
    var flag = "xgo-counted-" + kind;
    try {
      if (sessionStorage.getItem(flag)) return;
      sessionStorage.setItem(flag, "1");
    } catch (e) { /* storage unavailable: count this load once */ }
    var now = new Date();
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    var day = now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
    var api = "https://abacus.jasoncameron.dev/hit/xgo-australia.github.io/";
    [base, base + "-" + day].forEach(function (key) {
      fetch(api + key, {
        method: "GET", mode: "cors", cache: "no-store",
        credentials: "omit", referrerPolicy: "no-referrer", keepalive: true
      }).catch(function () { /* counting must never break the page/game */ });
    });
  } catch (e) { /* silent: counter is optional */ }
})();
