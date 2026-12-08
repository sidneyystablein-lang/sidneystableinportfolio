/* ================= HEADER BEHAVIOR ================= */

const header = document.querySelector(".site-header");

if (header) {
  const isProjectPage = document.body.classList.contains("project-page");

  // PROJECT PAGES: always visible
  if (isProjectPage) {
    header.classList.add("sticky");
  }

}
/* ================= INTRO SCROLL ================= */

const scrollArrow = document.querySelector(".scroll-arrow");

if (scrollArrow) {
  scrollArrow.addEventListener("click", () => {
    document
      .getElementById("projects")
      .scrollIntoView({ behavior: "smooth" });
  });
}

/* ================= INDEX PROJECT REVEALS ================= */

const projectCards = document.querySelectorAll(
  ".index-page .projects-grid .project-card"
);

if (projectCards.length && window.IntersectionObserver) {
  const projectGrid = projectCards[0].closest(".projects-grid");
  projectGrid.classList.add("has-scroll-reveal");

  const projectCardObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  projectCards.forEach((card) => projectCardObserver.observe(card));
}

/* ================= PROJECT SECTION UNDERLINE ================= */

document.querySelectorAll(".project-page .project-section-nav").forEach((nav) => {
  const sections = Array.from(nav.querySelectorAll('a[href^="#"]'))
    .map((link) => ({
      link,
      section: document.getElementById(link.getAttribute("href").slice(1))
    }))
    .filter((item) => item.section);

  if (!sections.length) {
    return;
  }

  const updateActiveSection = () => {
    const activationPoint = Math.max(
      nav.getBoundingClientRect().bottom + 24,
      window.innerHeight * 0.3
    );
    let activeIndex = 0;

    sections.forEach(({ section }, index) => {
      if (section.getBoundingClientRect().top <= activationPoint) {
        activeIndex = index;
      }
    });

    sections.forEach(({ link }, index) => {
      if (index === activeIndex) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    const activeLink = sections[activeIndex].link;
    nav.style.setProperty("--project-nav-underline-x", `${activeLink.offsetLeft}px`);
    nav.style.setProperty(
      "--project-nav-underline-y",
      `${activeLink.offsetTop + activeLink.offsetHeight + 1}px`
    );
    nav.style.setProperty("--project-nav-underline-width", `${activeLink.offsetWidth}px`);
  };

  updateActiveSection();
  nav.classList.add("is-ready");
  window.addEventListener("scroll", updateActiveSection, { passive: true });
  window.addEventListener("resize", updateActiveSection);
  if (document.fonts) {
    document.fonts.ready.then(updateActiveSection);
  }
});

/* ================= PROJECT DROPDOWN ================= */

const projectNav = document.querySelector(".nav-projects");
const projectToggle = document.querySelector(".projects-toggle");

if (projectNav && projectToggle) {
  const projectToggleIcon = projectToggle.querySelector("i");
  const setProjectNavOpen = (isOpen) => {
    projectNav.classList.toggle("open", isOpen);
    projectToggle.setAttribute("aria-expanded", String(isOpen));
    projectToggleIcon?.classList.toggle("fa-angle-up", isOpen);
    projectToggleIcon?.classList.toggle("fa-angle-down", !isOpen);
  };

  projectToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    setProjectNavOpen(!projectNav.classList.contains("open"));
  });

  document.addEventListener("click", (e) => {
    if (!projectNav.contains(e.target)) {
      setProjectNavOpen(false);
    }
  });
}

/* ================= SLIDESHOW ================= */

const slideshows = document.querySelectorAll(".slideshow-container");

slideshows.forEach((slideshow) => {
  const slides = slideshow.querySelectorAll(".slide");
  const dotsContainer = slideshow.querySelector(".dots-container");
  let dots = slideshow.querySelectorAll(".dot");
  const prevBtn = slideshow.querySelector(".slide-prev");
  const nextBtn = slideshow.querySelector(".slide-next");
  
  if (dotsContainer && dots.length !== slides.length) {
    dotsContainer.innerHTML = "";
    slides.forEach((_, index) => {
      const dot = document.createElement("span");
      dot.className = "dot";
      dot.dataset.slide = index;
      dotsContainer.appendChild(dot);
    });
    dots = slideshow.querySelectorAll(".dot");
  }

  let currentSlide = 0;

  // Show slide by index
  function showSlide() {
    slides.forEach((slide) => slide.classList.remove("active"));
    dots.forEach((dot) => dot.classList.remove("active"));
    
    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
  }

  // Next slide
  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide();
  }

  // Previous slide
  function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide();
  }

  // Dot navigation
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      currentSlide = parseInt(dot.dataset.slide);
      showSlide();
    });
  });

  // Button navigation
  if (nextBtn) nextBtn.addEventListener("click", nextSlide);
  if (prevBtn) prevBtn.addEventListener("click", prevSlide);

  // Initialize first slide
  showSlide();
});

/* ================= PROJECT STORY TABS ================= */

document.querySelectorAll(".story-tabs[role='tablist']").forEach((tabList) => {
  const tabs = Array.from(tabList.querySelectorAll("[role='tab']"));

  if (!tabs.length) return;

  function updateTabUnderline(
    tab = tabs.find((item) => item.getAttribute("aria-selected") === "true")
  ) {
    if (!tab) return;

    tabList.style.setProperty(
      "--story-tab-underline-x",
      `${tab.offsetLeft}px`
    );
    tabList.style.setProperty(
      "--story-tab-underline-y",
      `${tab.offsetTop + tab.offsetHeight + 1}px`
    );
    tabList.style.setProperty("--story-tab-underline-width", `${tab.offsetWidth}px`);
  }

  function activateTab(tab, moveFocus = false) {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;

      const panel = document.getElementById(item.getAttribute("aria-controls"));
      if (panel) panel.hidden = !selected;
    });

    updateTabUnderline();
    if (moveFocus) tab.focus();
  }

  activateTab(tabs.find((tab) => tab.getAttribute("aria-selected") === "true") || tabs[0]);
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => tabList.classList.add("is-ready"));
  });
  window.addEventListener("resize", updateTabUnderline);
  if (document.fonts) {
    document.fonts.ready.then(updateTabUnderline);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("pointerenter", () => updateTabUnderline(tab));
    tab.addEventListener("focus", () => updateTabUnderline(tab));
    tab.addEventListener("click", () => activateTab(tab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex;

      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = tabs.length - 1;
      else return;

      event.preventDefault();
      activateTab(tabs[nextIndex], true);
    });
  });

  tabList.addEventListener("pointerleave", updateTabUnderline);
  tabList.addEventListener("focusout", (event) => {
    if (!tabList.contains(event.relatedTarget)) updateTabUnderline();
  });
});

/* ================= CONTACT FORM ================= */

const contactForm = document.querySelector("#contactForm");
const contactStatusPopup = document.querySelector("#contactStatusPopup");

if (contactForm && contactStatusPopup) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameField = contactForm.querySelector("input[name='name']");
    const emailField = contactForm.querySelector("input[name='email']");
    const messageField = contactForm.querySelector("textarea[name='message']");

    const name = nameField.value.trim();
    const email = emailField.value.trim();
    const message = messageField.value.trim();

    const subject = encodeURIComponent(`New message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

    window.location.href = `mailto:sidneyystablein@gmail.com?subject=${subject}&body=${body}`;

    contactForm.reset();
    contactStatusPopup.classList.add("visible");

    window.setTimeout(() => {
      contactStatusPopup.classList.remove("visible");
    }, 2500);
  });
}

/* ================= BEFORE/AFTER SLIDERS ================= */

const sliders = document.querySelectorAll(".before-after-slider");

sliders.forEach(slider => {
  const range = slider.querySelector(".fade-slider");
  const afterImage = slider.querySelector(".after-image");
  const labelBefore = slider.querySelector(".label.before");
  const labelAfter = slider.querySelector(".label.after");

  function update(value) {
    const percent = parseFloat(value);

    // fade top image ONLY (never whole container)
    afterImage.style.opacity = 1 - (percent / 100);

    // label active states
    if (labelBefore) {
      labelBefore.classList.toggle("active", percent < 40);
    }

    if (labelAfter) {
      labelAfter.classList.toggle("active", percent > 60);
    }
  }

  function set(value) {
    range.value = value;
    update(value);
  }

  // init
  update(range.value);

  // slider interaction
  range.addEventListener("input", e => {
    update(e.target.value);
  });

  // label clicks
  if (labelBefore) {
    labelBefore.addEventListener("click", () => set(0));
  }

  if (labelAfter) {
    labelAfter.addEventListener("click", () => set(100));
  }
});