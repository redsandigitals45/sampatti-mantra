/* About Us hero image slideshow (rotates every 3 seconds) */
(function () {
  var hero = document.querySelector("[data-about-hero]");
  if (!hero) return;

  var slides = hero.querySelectorAll("img");
  var dots = hero.querySelectorAll(".about-hero-dots button");
  if (slides.length < 2) return;

  var index = 0;
  var timer = null;

  function show(next) {
    index = (next + slides.length) % slides.length;
    slides.forEach(function (img, i) {
      img.classList.toggle("is-active", i === index);
    });
    dots.forEach(function (dot, i) {
      dot.setAttribute("aria-selected", i === index ? "true" : "false");
    });
  }

  function start() {
    clearInterval(timer);
    timer = setInterval(function () {
      show(index + 1);
    }, 3000);
  }

  dots.forEach(function (dot, i) {
    dot.addEventListener("click", function () {
      show(i);
      start();
    });
  });

  start();
})();
