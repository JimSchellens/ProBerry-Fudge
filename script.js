/* ProBerry Fudge — teaser interactions */
(function () {
  "use strict";

  // ----- Footer year -----
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ----- Scroll reveal -----
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // ----- Signup form (teaser: client-side only) -----
  var form = document.getElementById("signupForm");
  var note = document.getElementById("formNote");
  if (form) {
    var field = form.querySelector(".field");
    var input = document.getElementById("email");
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var value = (input.value || "").trim();

      if (!emailRe.test(value)) {
        field.classList.add("is-invalid");
        note.classList.remove("is-success");
        note.textContent = "Please enter a valid email so we can reach you.";
        input.focus();
        return;
      }

      field.classList.remove("is-invalid");

      // NOTE: Wire this up to your ESP / backend (Mailchimp, Klaviyo, etc.).
      // For the teaser we confirm locally and remember the visitor.
      try {
        localStorage.setItem("proberry_early_access", value);
      } catch (err) {
        /* storage may be blocked; non-fatal */
      }

      form.reset();
      note.classList.add("is-success");
      note.textContent = "You're on the list! We'll be in touch before the first drop. 🍫";
    });

    input.addEventListener("input", function () {
      field.classList.remove("is-invalid");
    });
  }
})();
