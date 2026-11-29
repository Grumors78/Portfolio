// Scroll-reveal animations for the Projects, Skills and Contact sections
(function () {
  var items = document.querySelectorAll("[data-reveal]");
  if (!items.length) return;

  // Older browsers: just show everything
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach(function (el) {
    observer.observe(el);
  });

  // The header "Contact" button scrolls to the contact section
  var navButton = document.querySelector(".nav-button");
  var contact = document.getElementById("contact");
  if (navButton && contact) {
    navButton.addEventListener("click", function () {
      contact.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
})();
