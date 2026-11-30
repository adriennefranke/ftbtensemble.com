// Spins the "/" in the ensemble name every so often, and on click (home) or hover (header).
(function () {
  var slash = document.querySelector(".display .slash, .site-name .slash");
  if (!slash) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var visible = true;

  function spin() {
    if (slash.classList.contains("is-spinning")) return;
    slash.classList.add("is-spinning");
  }

  slash.addEventListener("animationend", function () {
    slash.classList.remove("is-spinning");
  });

  // Never quite regular: the next spin comes 7 to 13 seconds after the last.
  function schedule(delay) {
    setTimeout(function () {
      if (visible && !document.hidden) spin();
      schedule(7000 + Math.random() * 6000);
    }, delay);
  }
  schedule(2500);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
    }).observe(slash);
  }

  var title = slash.closest(".display");
  if (title) {
    title.addEventListener("click", spin);
  } else {
    // The header name is a link home, so hovering it spins the slash instead of clicking.
    slash.closest(".site-name").addEventListener("mouseenter", spin);
  }
})();
