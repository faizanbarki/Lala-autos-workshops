
/* ==========================
   LALA AUTO - INTERACTIONS
========================== */

document.addEventListener("DOMContentLoaded", () => {

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => document.querySelectorAll(selector);

  // LOADER
  window.addEventListener("load", () => {
    setTimeout(() => {
      $("#loader")?.classList.add("hide");
    }, 700);
  });

  // FAILSAFE LOADER
  setTimeout(() => {
    $("#loader")?.classList.add("hide");
  }, 3500);

  // THEME
  const themeToggle = $("#themeToggle");
  const savedTheme = localStorage.getItem("lala-theme") || "dark";

  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon();

  themeToggle?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("lala-theme", next);
    updateThemeIcon();

    showToast(next === "light" ? "Light mode enabled" : "Dark mode enabled");
  });

  function updateThemeIcon() {
    if (!themeToggle) return;

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";

    themeToggle.innerHTML = isDark
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
  }

  // MOBILE NAV
  const menuToggle = $("#menuToggle");
  const navLinks = $("#navLinks");

  menuToggle?.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    menuToggle.innerHTML = navLinks.classList.contains("open")
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  $$(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navLinks?.classList.remove("open");
      if (menuToggle) menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });

  document.addEventListener("click", (event) => {
    if (
      navLinks?.classList.contains("open") &&
      !navLinks.contains(event.target) &&
      !menuToggle?.contains(event.target)
    ) {
      navLinks.classList.remove("open");
      menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
  });

  // SCROLL EFFECTS
  const navbar = $("#navbar");
  const progress = $(".scroll-progress");
  const backToTop = $("#backToTop");

  function handleScroll() {
    const scrollY = window.scrollY;
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;

    navbar?.classList.toggle("scrolled", scrollY > 60);
    backToTop?.classList.toggle("show", scrollY > 500);

    if (progress) {
      progress.style.width =
        (totalHeight > 0 ? scrollY / totalHeight * 100 : 0) + "%";
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // REVEAL ANIMATION
  const revealElements = $$(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    });

    revealElements.forEach(element => revealObserver.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add("visible"));
  }

  // ACTIVE NAV LINK
  const sections = $$("main section[id]");

  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        $$(".nav-link").forEach(link => {
          link.classList.remove("active");

          if (link.getAttribute("href") === "#" + entry.target.id) {
            link.classList.add("active");
          }
        });
      });
    }, {
      threshold: 0.25
    });

    sections.forEach(section => navObserver.observe(section));
  }

  // TYPING EFFECT
  const typingElement = $(".typing-text");

  if (typingElement) {
    const words = [
      "BUILT TO LAST.",
      "MADE TO PERFORM.",
      "READY FOR THE ROAD.",
      "DRIVEN BY PASSION."
    ];

    let wordIndex = 0;
    let letterIndex = 0;
    let deleting = false;

    function typingLoop() {
      const word = words[wordIndex];

      typingElement.textContent = word.substring(0, letterIndex);

      if (!deleting) {
        letterIndex++;

        if (letterIndex > word.length) {
          deleting = true;
          setTimeout(typingLoop, 1400);
          return;
        }
      } else {
        letterIndex--;

        if (letterIndex <= 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
        }
      }

      setTimeout(typingLoop, deleting ? 45 : 90);
    }

    typingLoop();
  }

  // COUNTER ANIMATION
  const counters = $$(".counter");

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = Number(counter.dataset.target);

        if (!Number.isFinite(target)) {
          counterObserver.unobserve(counter);
          return;
        }

        const duration = 1600;
        const startTime = performance.now();

        function animateCounter(now) {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);

          counter.textContent = Math.floor(target * eased).toLocaleString();

          if (progress < 1) {
            requestAnimationFrame(animateCounter);
          }
        }

        requestAnimationFrame(animateCounter);
        counterObserver.unobserve(counter);
      });
    }, { threshold: .5 });

    counters.forEach(counter => counterObserver.observe(counter));
  } else {
    counters.forEach(counter => {
      counter.textContent = counter.dataset.target || "0";
    });
  }

  // 3D CARD TILT
  const tiltCards = $$(".tilt");

  if (window.matchMedia("(hover:hover)").matches) {
    tiltCards.forEach(card => {
      card.addEventListener("mousemove", event => {
        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 18;
        const rotateY = (x - centerX) / 18;

        card.style.transform =
          `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform =
          "perspective(900px) rotateX(0) rotateY(0)";
      });
    });
  }

  // CUSTOM CURSOR
  const cursorDot = $(".cursor-dot");
  const cursorRing = $(".cursor-ring");

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;

  if (window.matchMedia("(hover:hover)").matches) {
    document.addEventListener("mousemove", event => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      if (cursorDot) {
        cursorDot.style.left = mouseX + "px";
        cursorDot.style.top = mouseY + "px";
      }
    });

    function animateCursor() {
      ringX += (mouseX - ringX) * .12;
      ringY += (mouseY - ringY) * .12;

      if (cursorRing) {
        cursorRing.style.left = ringX + "px";
        cursorRing.style.top = ringY + "px";
      }

      requestAnimationFrame(animateCursor);
    }

    animateCursor();

    $$("a,button,.gallery-item,.service-card").forEach(element => {
      element.addEventListener("mouseenter", () => {
        cursorRing?.classList.add("hovered");
      });

      element.addEventListener("mouseleave", () => {
        cursorRing?.classList.remove("hovered");
      });
    });
  }

  // MAGNETIC BUTTONS
  if (window.matchMedia("(hover:hover)").matches) {
    $$(".magnetic").forEach(button => {
      button.addEventListener("mousemove", event => {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;

        button.style.transform = `translate(${x * .08}px, ${y * .08}px)`;
      });

      button.addEventListener("mouseleave", () => {
        button.style.transform = "";
      });
    });
  }

  // RIPPLE EFFECT
  $$("button,.btn").forEach(button => {
    button.addEventListener("click", event => {
      const rect = button.getBoundingClientRect();
      const ripple = document.createElement("span");

      ripple.className = "ripple";

      const size = Math.max(rect.width, rect.height);

      ripple.style.width = size + "px";
      ripple.style.height = size + "px";
      ripple.style.left = (event.clientX - rect.left - size / 2) + "px";
      ripple.style.top = (event.clientY - rect.top - size / 2) + "px";

      button.style.position = "relative";
      button.style.overflow = "hidden";
      button.appendChild(ripple);

      setTimeout(() => ripple.remove(), 650);
    });
  });

  // GALLERY LIGHTBOX
  const lightbox = $("#lightbox");
  const lightboxImg = $("#lightboxImg");
  const lightboxClose = $(".lightbox-close");

  $$(".gallery-item").forEach(item => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");

      if (!img || !lightbox || !lightboxImg) return;

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add("show");
      document.body.classList.add("no-scroll");
    });
  });

  function closeLightbox() {
    lightbox?.classList.remove("show");
    document.body.classList.remove("no-scroll");
  }

  lightboxClose?.addEventListener("click", closeLightbox);

  lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeLightbox();
  });

  // FAQ ACCORDION
  $$(".faq-item").forEach(item => {
    const button = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    button?.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      $$(".faq-item").forEach(other => {
        other.classList.remove("open");

        const otherAnswer = other.querySelector(".faq-answer");
        if (otherAnswer) otherAnswer.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("open");

        if (answer) {
          answer.style.maxHeight = answer.scrollHeight + "px";
        }
      }
    });
  });

  // WHATSAPP SETTINGS
  // Replace with your actual number, country code included.
  const WHATSAPP_NUMBER = "923000000000";

  const whatsappFloat = $("#whatsappFloat");

  if (whatsappFloat) {
    whatsappFloat.href =
      "https://wa.me/" + WHATSAPP_NUMBER +
      "?text=" + encodeURIComponent("Hello Lala Auto! I need vehicle service.");

    whatsappFloat.target = "_blank";
    whatsappFloat.rel = "noopener";
  }

  // CONTACT FORM
  const contactForm = $("#contactForm");

  contactForm?.addEventListener("submit", event => {
    event.preventDefault();

    const name = $("#customerName").value.trim();
    const phone = $("#customerPhone").value.trim();
    const vehicle = $("#vehicleName").value.trim();
    const service = $("#serviceType").value;
    const message = $("#customerMessage").value.trim();

    if (!name || !phone || !vehicle || !service || !message) {
      showToast("Please fill all fields.");
      return;
    }

    const text =
      "🚗 *LALA AUTO SERVICE REQUEST*\n\n" +
      "👤 Name: " + name + "\n" +
      "📞 Phone: " + phone + "\n" +
      "🚘 Vehicle: " + vehicle + "\n" +
      "🔧 Service: " + service + "\n" +
      "📝 Problem: " + message;

    const url =
      "https://wa.me/" + WHATSAPP_NUMBER +
      "?text=" + encodeURIComponent(text);

    showToast("Opening WhatsApp...");

    window.open(url, "_blank", "noopener");
  });

  // TOAST
  let toastTimer;

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;

    toast.querySelector("span").textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  // FOOTER YEAR
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  // SUBTLE HERO PARALLAX
  const heroImage = $(".hero-visual");

  if (heroImage && window.matchMedia("(hover:hover)").matches) {
    window.addEventListener("mousemove", event => {
      const x = (event.clientX / window.innerWidth - .5) * 10;
      const y = (event.clientY / window.innerHeight - .5) * 10;

      heroImage.style.transform = `translate(${x}px, ${y}px)`;
    });
  }

  // IMAGE LOAD FADE
  $$("img").forEach(img => {
    img.addEventListener("load", () => {
      img.style.opacity = "1";
    });

    img.addEventListener("error", () => {
      img.style.opacity = ".5";
    });
  });

});
