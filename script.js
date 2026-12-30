/* ==========================================================================
   Personal Portfolio Interactive Logic
   Pure Vanilla JavaScript (ES6+) — No external libraries required
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerClose = document.getElementById("drawerClose");
  const drawerBackdrop = document.getElementById("drawerBackdrop");

  const typedText = document.getElementById("typedText");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const contactForm = document.getElementById("contactForm");
  const toastEl = document.getElementById("toast");
  const currentYearEl = document.getElementById("currentYear");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Helper: Toast Notification
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     Current Year in Footer
     ------------------------------------------------------------------------ */
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Scroll Progress Bar & Header Backdrop
     ------------------------------------------------------------------------ */
  function updateScrollUI() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", scrollTop > 20);
    }
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------------
     Active Navigation Link Scroll Spy
     ------------------------------------------------------------------------ */
  function setActiveNav(id) {
    const targetHash = `#${id}`;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === targetHash);
    });
    mobileNavLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === targetHash);
    });
  }

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function openDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add("open");
    drawerBackdrop.classList.add("open");
    menuToggle.classList.add("open");
    menuToggle.setAttribute("aria-expanded", "true");
    mobileDrawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove("open");
    drawerBackdrop.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    mobileDrawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.contains("open");
      if (isOpen) closeDrawer();
      else openDrawer();
    });
  }

  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);

  document.querySelectorAll(".mobile-nav-link, .mobile-cta, .mobile-brand").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeDrawer();
    }
  });

  /* ------------------------------------------------------------------------
     Hero Typing / Learning Rotator
     ------------------------------------------------------------------------ */
  if (typedText && !prefersReducedMotion) {
    const phrases = [
      "HTML & CSS.",
      "JavaScript basics.",
      "responsive layouts.",
      "web development."
    ];
    let phraseIdx = 0;
    let charIdx = phrases[0].length;
    let isDeleting = true;

    function tickTyping() {
      const current = phrases[phraseIdx];
      let delay = 1400;

      if (isDeleting) {
        charIdx -= 1;
        typedText.textContent = current.slice(0, charIdx);
        delay = 42;
        if (charIdx === 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          delay = 320;
        }
      } else {
        charIdx += 1;
        typedText.textContent = current.slice(0, charIdx);
        delay = 78;
        if (charIdx === current.length) {
          isDeleting = true;
          delay = 1900;
        }
      }

      setTimeout(tickTyping, delay);
    }

    setTimeout(tickTyping, 1800);
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = parseInt(entry.target.dataset.delay || "0", 10);
          setTimeout(() => {
            entry.target.classList.add("in-view");
          }, delay);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* ------------------------------------------------------------------------
     Subtle Card Spotlight Mouse Tracking
     ------------------------------------------------------------------------ */
  if (window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Placeholder Social Links Notice
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".placeholder-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const label = link.dataset.placeholder || "social link";
      showToast(`Placeholder: add your real ${label} URL in index.html.`);
    });
  });

  /* ------------------------------------------------------------------------
     Copy Email to Clipboard
     ------------------------------------------------------------------------ */
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.copy || "";
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "Copied!";
        showToast(`Placeholder email copied: ${email}`);
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 2000);
      } catch {
        showToast(`Copy manually: ${email}`);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation & Formspree Submission
     ------------------------------------------------------------------------ */
  const formStatus = document.getElementById("formStatus");
  let isSubmitting = false;

  function setFormStatus(type, message) {
    if (!formStatus) return;
    if (!message) {
      formStatus.hidden = true;
      formStatus.textContent = "";
      formStatus.classList.remove("success", "error");
      return;
    }
    formStatus.hidden = false;
    formStatus.textContent = message;
    formStatus.classList.remove("success", "error");
    formStatus.classList.add(type);
    formStatus.setAttribute("role", type === "error" ? "alert" : "status");
  }

  function setFieldError(input, errorId, message) {
    const group = input.closest(".form-group");
    const errEl = document.getElementById(errorId);
    if (group) group.classList.toggle("invalid", Boolean(message));
    if (errEl) errEl.textContent = message;
  }

  function validateForm() {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    let valid = true;

    const nameVal = nameInput.value.trim();
    if (nameVal.length < 2) {
      setFieldError(nameInput, "nameError", "Please enter your name (at least 2 characters).");
      valid = false;
    } else {
      setFieldError(nameInput, "nameError", "");
    }

    const emailVal = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(emailVal)) {
      setFieldError(emailInput, "emailError", "Please enter a valid email address.");
      valid = false;
    } else {
      setFieldError(emailInput, "emailError", "");
    }

    const subjectVal = subjectInput.value.trim();
    if (subjectVal.length < 3) {
      setFieldError(subjectInput, "subjectError", "Please add a short subject line.");
      valid = false;
    } else {
      setFieldError(subjectInput, "subjectError", "");
    }

    const messageVal = messageInput.value.trim();
    if (messageVal.length < 10) {
      setFieldError(messageInput, "messageError", "Message should be at least 10 characters long.");
      valid = false;
    } else {
      setFieldError(messageInput, "messageError", "");
    }

    return valid;
  }

  if (contactForm) {
    contactForm.querySelectorAll("input, textarea").forEach((field) => {
      field.addEventListener("input", () => {
        const errId = `${field.id}Error`;
        setFieldError(field, errId, "");
        if (formStatus && !formStatus.hidden) {
          setFormStatus("", "");
        }
      });
    });

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (isSubmitting) return;

      setFormStatus("", "");

      if (!validateForm()) {
        setFormStatus("error", "Please fix the highlighted fields before sending.");
        showToast("Please fix the highlighted fields before sending.");
        return;
      }

      const submitBtn = document.getElementById("submitBtn");
      const label = submitBtn ? submitBtn.querySelector(".btn-label") : null;
      const originalText = label ? label.textContent : "Send Message";
      const senderName = document.getElementById("name").value.trim();

      isSubmitting = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute("aria-busy", "true");
      }
      if (label) label.textContent = "Sending...";

      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: {
            Accept: "application/json"
          }
        });

        if (response.ok) {
          contactForm.reset();
          const successMsg = `Thanks, ${senderName}! Your message has been sent successfully.`;
          setFormStatus("success", successMsg);
          showToast(successMsg);
        } else {
          let errorMsg = "Something went wrong while sending your message. Please try again.";
          try {
            const data = await response.json();
            if (data && Array.isArray(data.errors) && data.errors.length > 0) {
              errorMsg = data.errors.map((err) => err.message).join(" ");
            }
          } catch {
            // Fall back to default error message when response body is not JSON.
          }
          setFormStatus("error", errorMsg);
          showToast(errorMsg);
        }
      } catch {
        const networkMsg = "Unable to send message. Please check your internet connection and try again.";
        setFormStatus("error", networkMsg);
        showToast(networkMsg);
      } finally {
        isSubmitting = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.removeAttribute("aria-busy");
        }
        if (label) label.textContent = originalText;
      }
    });
  }
})();
