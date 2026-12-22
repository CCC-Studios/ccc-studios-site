// Copies the invitation. If the browser refuses, it selects the text so it can be copied by hand.
document.querySelectorAll("button[data-copy]").forEach(function (b) {
  var label = b.textContent, fr = b.closest("[lang=fr]");
  b.addEventListener("click", function () {
    var t = document.getElementById(b.dataset.copy);
    function say(m) { b.textContent = m; setTimeout(function () { b.textContent = label; }, 2500); }
    function byHand() { getSelection().selectAllChildren(t); say(fr ? "Sélectionné : copiez-le" : "Selected: now copy it"); }
    if (!navigator.clipboard) return byHand();
    navigator.clipboard.writeText(t.textContent).then(function () { say(fr ? "Copié" : "Copied"); }, byHand);
  });
});
