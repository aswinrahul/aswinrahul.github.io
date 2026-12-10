(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const updateHeaderScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  /* ------------------------------------------------------------------------
     2. Accessible Mobile Navigation
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const mobileNavLinks = mobileNav ? mobileNav.querySelectorAll("a") : [];

  const setMobileMenuOpen = (isOpen) => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    mobileNav.hidden = !isOpen;
  };

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const currentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenuOpen(!currentlyOpen);
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => setMobileMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMobileMenuOpen(false);
        menuToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        menuToggle.getAttribute("aria-expanded") === "true" &&
        header &&
        !header.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 992 && menuToggle.getAttribute("aria-expanded") === "true") {
        setMobileMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Section Scroll-Spy
     ------------------------------------------------------------------------ */
  const desktopNavLinks = document.querySelectorAll(".nav-desktop .nav-link");
  const trackedSections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window && trackedSections.length && desktopNavLinks.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute("id");
          desktopNavLinks.forEach((link) => {
            const matches = link.getAttribute("data-nav") === activeId;
            link.classList.toggle("is-active", matches);
          });
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.05 }
    );

    trackedSections.forEach((section) => spyObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     4. Hero Role Rotator
     ------------------------------------------------------------------------ */
  const roleElement = document.getElementById("role-rotator");
  const roles = [
    "Electronics Engineer",
    "Embedded Systems Enthusiast",
    "IoT Developer",
    "Technology Explorer"
  ];

  if (roleElement && !prefersReducedMotion) {
    let roleIndex = 0;
    window.setInterval(() => {
      roleElement.classList.add("is-changing");
      window.setTimeout(() => {
        roleIndex = (roleIndex + 1) % roles.length;
        roleElement.textContent = roles[roleIndex];
        roleElement.classList.remove("is-changing");
      }, 240);
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     5. Projects Suite Tabs & Rendering
     ------------------------------------------------------------------------ */
  const projectsGrid = document.getElementById("projects-grid");
  const linkedinArchiveCard = document.getElementById("linkedin-archive-card");
  const tabButtons = Array.from(document.querySelectorAll(".suite-tab"));
  const portfolioData = window.PORTFOLIO_DATA || { verifiedProjects: [], linkedinProjectTemplates: [] };

  const getPublishedProjects = () => {
    const verified = Array.isArray(portfolioData.verifiedProjects)
      ? portfolioData.verifiedProjects.filter((item) => item.published !== false)
      : [];
    const enabledLinkedIn = Array.isArray(portfolioData.linkedinProjectTemplates)
      ? portfolioData.linkedinProjectTemplates.filter((item) => item.published === true)
      : [];
    return [...verified, ...enabledLinkedIn];
  };

  const createProjectCard = (project) => {
    const article = document.createElement("article");
    article.className = "project-card";

    if (project.image) {
      const media = document.createElement("div");
      media.className = "project-media";
      const img = document.createElement("img");
      img.src = project.image;
      img.alt = project.imageAlt || `${project.title} preview`;
      img.width = 1280;
      img.height = 800;
      img.loading = "lazy";
      img.decoding = "async";
      media.appendChild(img);
      article.appendChild(media);
    }

    const body = document.createElement("div");
    body.className = "project-body";

    if (project.categoryLabel) {
      const kicker = document.createElement("span");
      kicker.className = "project-kicker";
      kicker.textContent = project.categoryLabel;
      body.appendChild(kicker);
    }

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = project.title;
    body.appendChild(title);

    if (project.description) {
      const desc = document.createElement("p");
      desc.className = "project-desc";
      desc.textContent = project.description;
      body.appendChild(desc);
    }

    if (Array.isArray(project.technologies) && project.technologies.length > 0) {
      const tagList = document.createElement("ul");
      tagList.className = "tag-list";
      project.technologies.forEach((tech) => {
        const li = document.createElement("li");
        li.className = "tag-pill";
        li.textContent = tech;
        tagList.appendChild(li);
      });
      body.appendChild(tagList);
    }

    if (Array.isArray(project.links) && project.links.length > 0) {
      const actions = document.createElement("div");
      actions.className = "project-actions";
      project.links.forEach((linkInfo) => {
        if (!linkInfo.url) return;
        const anchor = document.createElement("a");
        anchor.href = linkInfo.url;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        anchor.className = "link-violet";
        anchor.textContent = linkInfo.label;
        actions.appendChild(anchor);
      });
      body.appendChild(actions);
    }

    article.appendChild(body);
    return article;
  };

  const renderProjects = (filterKey) => {
    if (!projectsGrid) return;
    const allProjects = getPublishedProjects();

    const filtered = allProjects.filter((project) => {
      if (filterKey === "all") return true;
      if (filterKey === "linkedin") return project.category === "hardware";
      return project.category === filterKey;
    });

    projectsGrid.replaceChildren();

    if (filtered.length > 0) {
      projectsGrid.hidden = false;
      filtered.forEach((project) => {
        projectsGrid.appendChild(createProjectCard(project));
      });
    } else {
      projectsGrid.hidden = true;
    }

    if (linkedinArchiveCard) {
      linkedinArchiveCard.hidden = filterKey !== "all" && filterKey !== "linkedin";
    }
  };

  if (tabButtons.length > 0) {
    renderProjects("all");

    tabButtons.forEach((btn, index) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter") || "all";
        tabButtons.forEach((other) => {
          const isSelected = other === btn;
          other.classList.toggle("is-active", isSelected);
          other.setAttribute("aria-selected", String(isSelected));
        });
        renderProjects(filter);
      });

      btn.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const delta = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (index + delta + tabButtons.length) % tabButtons.length;
        tabButtons[nextIndex].focus();
        tabButtons[nextIndex].click();
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Contact Form Validation & Web3Forms Submission
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const submitBtn = document.getElementById("submit-btn");
  const formStatus = document.getElementById("form-status");

  const setFieldError = (fieldId, message) => {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(`error-${fieldId}`);
    if (input) {
      input.classList.toggle("is-invalid", Boolean(message));
      input.setAttribute("aria-invalid", message ? "true" : "false");
    }
    if (errorEl) {
      errorEl.textContent = message || "";
    }
  };

  const validateContactForm = () => {
    let isValid = true;
    const nameInput = document.getElementById("full_name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    const nameVal = nameInput ? nameInput.value.trim() : "";
    const emailVal = emailInput ? emailInput.value.trim() : "";
    const subjectVal = subjectInput ? subjectInput.value.trim() : "";
    const messageVal = messageInput ? messageInput.value.trim() : "";

    if (nameVal.length < 2) {
      setFieldError("full_name", "Please enter your name.");
      isValid = false;
    } else {
      setFieldError("full_name", "");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailVal)) {
      setFieldError("email", "Please enter a valid email address.");
      isValid = false;
    } else {
      setFieldError("email", "");
    }

    if (subjectVal.length < 2) {
      setFieldError("subject", "Please enter a brief subject.");
      isValid = false;
    } else {
      setFieldError("subject", "");
    }

    if (messageVal.length < 10) {
      setFieldError("message", "Please enter a message of at least 10 characters.");
      isValid = false;
    } else {
      setFieldError("message", "");
    }

    return isValid;
  };

  if (contactForm) {
    ["full_name", "email", "subject", "message"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", () => {
          if (el.classList.contains("is-invalid")) {
            validateContactForm();
          }
        });
      }
    });

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (formStatus) {
        formStatus.hidden = true;
        formStatus.className = "form-status";
        formStatus.textContent = "";
      }

      if (!validateContactForm()) {
        const firstInvalid = contactForm.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const btnLabel = submitBtn ? submitBtn.querySelector(".btn-label") : null;
      if (submitBtn) submitBtn.disabled = true;
      if (btnLabel) btnLabel.textContent = "Sending...";

      try {
        const formData = new FormData(contactForm);
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" }
        });
        const result = await response.json();

        if (response.ok && result.success) {
          contactForm.reset();
          if (formStatus) {
            formStatus.hidden = false;
            formStatus.className = "form-status is-success";
            formStatus.textContent = "Thank you — your message has been sent successfully.";
          }
        } else {
          throw new Error(result.message || "Submission could not be completed.");
        }
      } catch (err) {
        if (formStatus) {
          formStatus.hidden = false;
          formStatus.className = "form-status is-error";
          formStatus.textContent =
            "Unable to send right now. Please try again or reach out directly via LinkedIn or GitHub.";
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (btnLabel) btnLabel.textContent = "Send Message";
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Footer Copyright Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
