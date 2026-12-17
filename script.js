document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const revealElements = document.querySelectorAll(".reveal");
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  const currentYear = document.getElementById("currentYear");

  // 1. Dynamic Footer Year
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // 2. Sticky Navbar Scroll Effect
  const handleNavbarScroll = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
  };
  window.addEventListener("scroll", handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // 3. Mobile Navigation Toggle
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu after clicking a link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  // 4. Active Navigation Link Highlighting on Scroll
  const highlightActiveNav = () => {
    const scrollPos = window.scrollY + 130;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  };
  window.addEventListener("scroll", highlightActiveNav, { passive: true });
  highlightActiveNav();

  // 5. Section Entrance Animations (Intersection Observer)
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  // 6. Contact Form Frontend Validation
  const showError = (id, message) => {
    const el = document.getElementById(id);
    if (el) el.textContent = message;
  };

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    let isValid = true;
    showError("nameError", "");
    showError("emailError", "");
    showError("subjectError", "");
    showError("messageError", "");
    formFeedback.textContent = "";
    formFeedback.className = "form-feedback";

    if (name.length < 2) {
      showError("nameError", "Please enter your name (at least 2 characters).");
      isValid = false;
    }
    if (!isValidEmail(email)) {
      showError("emailError", "Please enter a valid email address.");
      isValid = false;
    }
    if (subject.length < 3) {
      showError("subjectError", "Please enter a brief subject.");
      isValid = false;
    }
    if (message.length < 10) {
      showError("messageError", "Please enter a message (at least 10 characters).");
      isValid = false;
    }

    if (!isValid) {
      formFeedback.textContent = "Please fix the highlighted fields above.";
      formFeedback.classList.add("error");
      return;
    }

    // Frontend-only confirmation (no backend connected)
    formFeedback.textContent =
      "Form validated successfully! Note: No backend is connected yet, so please email me directly at aarthibalamurugan452@gmail.com.";
    formFeedback.classList.add("success");
    contactForm.reset();
  });
});