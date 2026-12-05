(function () {
  "use strict";

  var BUSINESS_EMAIL = "info@jayshrienterprises.in";
  var BUSINESS_PHONE = "8591556778";
  var BUSINESS_WA = "918591556778";

  var CATALOG_INDEX = [
    {
      title: "Full 47-Model Equipment Sales & Rate Catalog (Rs 5,000 Lower)",
      category: "Catalog Directory • Sale & Hire Rates",
      url: "equipment-sales.html",
    },
    {
      title: "ZLP 800 Rope Suspended Platform On Rent (7.5 m)",
      category: "Rental Service • 800 Kg Capacity",
      url: "rental-platforms.html#rope-suspended-platform",
    },
    {
      title: "Galvanized ZLP 800 Facade & Painting Cradle",
      category: "Rental Service • Coastal Rust-Resistant",
      url: "rental-platforms.html#zlp800-galvanized-cradle",
    },
    {
      title: "90° L-Shaped Corner & Double Deck Platform",
      category: "Special Access • Glazing & Cladding",
      url: "rental-platforms.html#double-deck-platform",
    },
    {
      title: "ZLP 630 & Compact Lift Duct / Chimney Cradle",
      category: "Compact Access • 250 Kg – 630 Kg",
      url: "rental-platforms.html#zlp630-compact-cradle",
    },
    {
      title: "Cradle Machine Assembly (75 m – 200 m Height)",
      category: "Cradle Machine • LTD 80 Hoists",
      url: "cradle-machines.html#cradle-machine-zlp800",
    },
    {
      title: "LTD 80 Electric Hoist (8.0 kN) & LSA 30 Safety Lock",
      category: "Hoist & Safety • 3°–8° Anti-Tilt Lock",
      url: "cradle-machines.html#hoist-safety-lock",
    },
    {
      title: "3-Phase IP-Rated Control Panel & 9.1 mm Wire Ropes",
      category: "Electrical & Ropes • 36V Safe Control",
      url: "cradle-machines.html#control-panel",
    },
    {
      title: "High-Rise Facade Glazing & ACP Cladding Access",
      category: "Facade Access • Turnkey Commissioning",
      url: "facade-access.html#facade-access-system",
    },
    {
      title: "Roof Suspension Outriggers & 1000 Kg Counterweights",
      category: "Roof Rigging • Parapet & Terrace Setup",
      url: "facade-access.html#roof-rigging-system",
    },
    {
      title: "ZLP 800-7.5 M / 10 M Rope Suspended Platform — Rs 2,45,000 / Piece",
      category: "Suspended Platform • Outright Sale",
      url: "equipment-sales.html#zlp800-75m-platform",
    },
    {
      title: "Lift Duct Suspended Platform (4 m Shaft) — Rs 2,50,000 / Piece",
      category: "Suspended Platform • Outright Sale",
      url: "equipment-sales.html#lift-duct-suspended-platform",
    },
    {
      title: "Galvanized Suspended Cradle Platform / Gondola — Rs 2,35,000 / Piece",
      category: "Suspended Platform • Outright Sale",
      url: "equipment-sales.html#galvanized-suspended-cradle",
    },
    {
      title: "Suspended Hanging Platform (HD 400 Kg) — Rs 3,96,000 / Piece",
      category: "Suspended Platform • Outright Sale",
      url: "equipment-sales.html#suspended-hanging-platform-hd",
    },
    {
      title: "Special Right Angle Suspended Platform 90° — Rs 2,15,000 / Piece",
      category: "Suspended Platform • Outright Sale",
      url: "equipment-sales.html#right-angle-90-platform",
    },
    {
      title: "Gondola Systems ZLP 800 Modular — Rs 2,35,000 / Piece",
      category: "Suspended Platform • Outright Sale",
      url: "equipment-sales.html#gondola-systems-zlp800",
    },
    {
      title: "Temporary Suspending Scaffold System — Rs 2,41,000 / Piece",
      category: "Suspended Platform • Outright Sale",
      url: "equipment-sales.html#temporary-suspending-scaffold",
    },
    {
      title: "JCE Heavy-Duty Suspended Platform (4-Deck) — Rs 2,16,000 / Piece",
      category: "Suspended Platform • Outright Sale",
      url: "equipment-sales.html#jce-heavy-duty-suspended-platform",
    },
    {
      title: "Wire Rope Suspended Platform LTD80 MS — Rs 2,37,000 / Piece",
      category: "Suspended Platform • Outright Sale",
      url: "equipment-sales.html#wire-rope-suspended-ms",
    },
    {
      title: "Construction Platform W-Type Single Mast — Rs 2,20,000 / Piece",
      category: "Suspended Platform • Outright Sale",
      url: "equipment-sales.html#construction-platform-wtype",
    },
    {
      title: "Rental Rope Suspended Platform — Rs 20,200 / Month",
      category: "Suspended Platform • Rental Plan",
      url: "equipment-sales.html#rental-rope-suspended-platform",
    },
    {
      title: "Temporary Rope Suspended Platform 7.5 m — Rs 2,17,000 / Piece",
      category: "Suspended Platform • Outright Sale",
      url: "equipment-sales.html#temporary-rope-suspended-platform",
    },
    {
      title: "Suspended Hanging Platform (500 Kg) — Rs 2,20,500 / Piece",
      category: "Suspended Platform • Outright Sale",
      url: "equipment-sales.html#suspended-hanging-platform-500",
    },
    {
      title: "Hot-Dip Galvanized Rope Suspended Platform — Rs 2,40,000 / Piece",
      category: "Suspended Platform • Outright Sale",
      url: "equipment-sales.html#hot-dip-galvanized-platform",
    },
    {
      title: "Rope Suspended Platform Hanging Cradle Kit — Rs 2,20,000 / Piece",
      category: "Suspended Platform • Outright Sale",
      url: "equipment-sales.html#rope-suspended-cradle-kit",
    },
    {
      title: "Temporary Suspended Platform (Compact Unit) — Rs 20,500 / Unit",
      category: "Suspended Platform • Hire Unit",
      url: "equipment-sales.html#temporary-suspended-unit",
    },
    {
      title: "ZLP 800 Rope Suspended Platform (30 kN MS Unit) — Rs 19,500 / Piece",
      category: "Suspended Platform • Hire Unit",
      url: "equipment-sales.html#zlp800-30kn-unit",
    },
    {
      title: "Rope Suspended Platform Galvanized 9.3 m/min — Rs 2,18,400 / Piece",
      category: "Suspended Platform • Outright Sale",
      url: "equipment-sales.html#rope-suspended-93-galv",
    },
    {
      title: "Galvanized Rope Suspended Platform (1.8 m Overhang) — Rs 2,20,000 / Piece",
      category: "Suspended Platform • Outright Sale",
      url: "equipment-sales.html#galvanized-18m-overhang",
    },
    {
      title: "Suspended Platform Standard ZLP 800 7.5 m — Rs 2,45,000 / Piece",
      category: "Suspended Platform • Outright Sale",
      url: "equipment-sales.html#suspended-platform-std",
    },
    {
      title: "Personnel Man Suspended Working Platform — Rs 18,800 / Piece",
      category: "Suspended Platform • Hire Unit",
      url: "equipment-sales.html#personnel-man-working-platform",
    },
    {
      title: "Rope Suspended Work Platform (800 Kg) — Rs 17,500 / Piece",
      category: "Suspended Platform • Hire Unit",
      url: "equipment-sales.html#rope-suspended-work-utility",
    },
    {
      title: "Lift Shaft / Duct Rope Suspended Platform (250 Kg 4 m) — Rs 2,25,000 / Piece",
      category: "Suspended Platform • Outright Sale",
      url: "equipment-sales.html#lift-shaft-duct-250kg",
    },
    {
      title: "Rope Suspended Platform On Rent — Rs 21,500 / Month",
      category: "Rental Service • ZLP 800",
      url: "equipment-sales.html#rental-zlp800-monthly",
    },
    {
      title: "Suspended Rope Platform On Rent (3-Month Rate) — Rs 20,500 / Piece",
      category: "Rental Service • ZLP 800",
      url: "equipment-sales.html#suspended-rope-on-rent",
    },
    {
      title: "Double Deck Suspended Platform — Rs 2,85,000 / Piece",
      category: "Rental Service & Sale • Twin Tier",
      url: "equipment-sales.html#double-deck-suspended-platform",
    },
    {
      title: "Temporary Suspended Platform For Rental — Rs 19,000 / Piece",
      category: "Rental Service • Full Safety Suite",
      url: "equipment-sales.html#temporary-platform-rental",
    },
    {
      title: "Suspended Rope Platform Rental (2x2.0 kW) — Rs 21,000 / Day",
      category: "Rental Service • With Installation",
      url: "equipment-sales.html#suspended-rope-day-rental",
    },
    {
      title: "Suspended Platform Rental (ZLP 800 Pack) — Rs 23,000 / Piece",
      category: "Rental Service • Safety Audited",
      url: "equipment-sales.html#suspended-platform-rental-pack",
    },
    {
      title: "Suspended Platform Rental Service (Turnkey) — Rs 20,000 / Month",
      category: "Rental Service • On-Site Erection",
      url: "equipment-sales.html#suspended-platform-service-monthly",
    },
    {
      title: "Wire Rope Suspended Platform Rental Services — Rs 17,300 / Day",
      category: "Rental Service • 2 x 2.0 kW",
      url: "equipment-sales.html#wire-rope-rental-service",
    },
    {
      title: "Rope Suspended Platform Rental Service (Pan-India) — Rs 18,000 / Month",
      category: "Rental Service • 2 x 1.5 kW",
      url: "equipment-sales.html#rope-suspended-pan-india",
    },
    {
      title: "Cradle Machine 75 Mtr (150 m Max Height) — Rs 21,500 / Piece",
      category: "Cradle Machine • LTD8 Hoist",
      url: "equipment-sales.html#cradle-machine-75mtr",
    },
    {
      title: "Automatic Cradle Machine (800 Kg) — Rs 17,500 / Piece",
      category: "Cradle Machine • Hire Unit",
      url: "equipment-sales.html#automatic-cradle-machine",
    },
    {
      title: "Cradle Machine Rented (250 m High-Rise) — Rs 20,000 / Piece",
      category: "Cradle Machine • High-Rise",
      url: "equipment-sales.html#cradle-machine-rented",
    },
    {
      title: "Suspended Cradles Machine (800 Kg Steel) — Rs 19,500 / Piece",
      category: "Cradle Machine • Hire Unit",
      url: "equipment-sales.html#suspended-cradles-machine",
    },
    {
      title: "JCE Rope Suspended Platform Machine On Rent — Rs 20,000 / Piece",
      category: "Cradle Machine • Hot-Dip Galvanized",
      url: "equipment-sales.html#jce-cradle-machine-rent",
    },
    {
      title: "Galvanized ZLP 800 Rope Suspended Platform System — Rs 2,23,000 / Piece",
      category: "Cradle System • Outright Sale",
      url: "equipment-sales.html#galvanized-zlp800-system",
    },
    {
      title: "Rope Suspended Cradle Machine Assembly — Rs 2,25,000 / Piece",
      category: "Cradle System • Outright Sale",
      url: "equipment-sales.html#rope-suspended-cradle-assembly",
    },
    {
      title: "Facade Access Platform (Parapet Clamp) — Rs 2,24,000 / Piece",
      category: "Facade Access • Outright Sale",
      url: "equipment-sales.html#facade-access-platform",
    },
    {
      title: "Facade Access Suspended System (250 Kg) — Rs 2,15,900 / Piece",
      category: "Facade Access • Outright Sale",
      url: "equipment-sales.html#facade-access-suspended-system",
    },
    {
      title: "Facade Access System (Stainless Steel Deck) — Rs 2,16,000 / Piece",
      category: "Facade Access • Outright Sale",
      url: "equipment-sales.html#facade-access-system-ss",
    },
    {
      title: "Wire Rope Suspended Platforms (Construction) — Rs 2,13,000 / Piece",
      category: "Construction Platform • Outright Sale",
      url: "equipment-sales.html#wire-rope-construction-platform",
    },
    {
      title: "Suspended Working Platform For Exterior Work — Rs 2,20,200 / Piece",
      category: "Construction Platform • Outright Sale",
      url: "equipment-sales.html#suspended-working-exterior",
    },
    {
      title: "Working Platform (Stainless Steel Guard Rail) — Rs 2,17,000 / Piece",
      category: "Work Platforms • Outright Sale",
      url: "equipment-sales.html#working-platform-ss",
    },
    {
      title: "Access Work Platform (900 mm Mobile Steel) — Rs 18,300 / Piece",
      category: "Work Platforms • Outright Sale",
      url: "equipment-sales.html#access-work-platform-900mm",
    },
    {
      title: "JCE Electric Builder Hoist / Construction Platform — Rs 2,25,000 / Piece",
      category: "Construction Lift • Outright Sale",
      url: "equipment-sales.html#jce-construction-builder-hoist",
    },
    {
      title: "Company Profile, PDI Inspection & GSTIN 27CDTPD1536Q1ZX",
      category: "About Jayshri Enterprises",
      url: "profile.html",
    },
  ];

  // Theme Toggle (Light / Dark Mode) persisted in localStorage
  var THEME_KEY = "jce-theme";
  function applyTheme(theme) {
    var isDark = theme === "dark";
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(isDark));
      var iconEl = btn.querySelector(".theme-toggle-icon");
      var labelEl = btn.querySelector(".theme-toggle-label");
      if (iconEl) iconEl.textContent = isDark ? "\u2600" : "\u263E";
      if (labelEl) labelEl.textContent = isDark ? "Light" : "Dark";
    });
  }

  var savedTheme = "light";
  try {
    if (localStorage.getItem(THEME_KEY) === "dark") {
      savedTheme = "dark";
    }
  } catch (e) {}
  applyTheme(savedTheme);

  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("[data-theme-toggle]") : null;
    if (!btn) return;
    var next =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "light"
        : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (err) {}
  });

  // Mobile menu toggle with aria-expanded
  document.querySelectorAll("[data-nav-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetId = btn.getAttribute("data-nav-toggle");
      var nav = document.getElementById(targetId);
      if (nav) {
        var isOpen = nav.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      }
    });
  });

  // Safe DOM-based client-side search suggest (no innerHTML injection)
  document.querySelectorAll("[data-search-input]").forEach(function (input) {
    var box = input.parentElement.querySelector("[data-search-suggest]");
    if (!box) return;

    function createSuggestLink(href, titleText, subText) {
      var a = document.createElement("a");
      a.href = href;
      var strong = document.createElement("strong");
      strong.textContent = titleText;
      var span = document.createElement("span");
      span.textContent = subText;
      a.appendChild(strong);
      a.appendChild(span);
      return a;
    }

    function renderMatches(query) {
      var q = query.trim().toLowerCase();
      while (box.firstChild) {
        box.removeChild(box.firstChild);
      }
      if (!q) {
        box.classList.remove("open");
        return;
      }
      var matches = CATALOG_INDEX.filter(function (item) {
        return (
          item.title.toLowerCase().indexOf(q) !== -1 ||
          item.category.toLowerCase().indexOf(q) !== -1
        );
      });
      if (!matches.length) {
        box.appendChild(
          createSuggestLink(
            "enquiry.html",
            "Request Custom Platform Configuration",
            "Call or WhatsApp Jayshri Enterprises (+91 " + BUSINESS_PHONE + ")"
          )
        );
      } else {
        matches.forEach(function (item) {
          box.appendChild(createSuggestLink(item.url, item.title, item.category));
        });
      }
      box.classList.add("open");
    }

    input.addEventListener("input", function () {
      renderMatches(input.value);
    });

    input.addEventListener("focus", function () {
      if (input.value.trim()) {
        renderMatches(input.value);
      }
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        box.classList.remove("open");
      }
    });

    document.addEventListener("click", function (e) {
      if (!input.parentElement.contains(e.target)) {
        box.classList.remove("open");
      }
    });
  });

  // Hero slider with prev/next, dots, pause-on-hover, and reduced-motion check
  var heroSliderCol = document.querySelector(".hero-slider-col");
  var heroSlides = document.querySelectorAll(".hero-slide");
  var heroDots = document.querySelectorAll(".hero-dot");
  if (heroSlides.length) {
    var currentSlide = 0;
    var slideTimer = null;
    var prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function showSlide(index) {
      currentSlide = (index + heroSlides.length) % heroSlides.length;
      heroSlides.forEach(function (s, i) {
        var active = i === currentSlide;
        s.classList.toggle("active", active);
        s.setAttribute("aria-hidden", String(!active));
      });
      heroDots.forEach(function (d, i) {
        var active = i === currentSlide;
        d.classList.toggle("active", active);
        d.setAttribute("aria-pressed", String(active));
      });
    }

    heroDots.forEach(function (dot, idx) {
      dot.addEventListener("click", function () {
        showSlide(idx);
        restartAuto();
      });
    });

    var prevBtn = document.querySelector("[data-hero-prev]");
    var nextBtn = document.querySelector("[data-hero-next]");
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        showSlide(currentSlide - 1);
        restartAuto();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        showSlide(currentSlide + 1);
        restartAuto();
      });
    }

    function stopAuto() {
      if (slideTimer) {
        clearInterval(slideTimer);
        slideTimer = null;
      }
    }

    function restartAuto() {
      stopAuto();
      if (prefersReducedMotion) return;
      slideTimer = setInterval(function () {
        showSlide(currentSlide + 1);
      }, 5000);
    }

    if (heroSliderCol) {
      heroSliderCol.addEventListener("mouseenter", stopAuto);
      heroSliderCol.addEventListener("mouseleave", restartAuto);
      heroSliderCol.addEventListener("focusin", stopAuto);
      heroSliderCol.addEventListener("focusout", restartAuto);
    }

    showSlide(0);
    restartAuto();
  }

  // Interactive Platform Selector / Configurator
  var selectorWrap = document.querySelector("[data-platform-selector]");
  if (selectorWrap) {
    var workEl = selectorWrap.querySelector("[data-sel-work]");
    var heightEl = selectorWrap.querySelector("[data-sel-height]");
    var spanEl = selectorWrap.querySelector("[data-sel-span]");
    var durationEl = selectorWrap.querySelector("[data-sel-duration]");
    var recTitleEl = selectorWrap.querySelector("[data-rec-title]");
    var recDescEl = selectorWrap.querySelector("[data-rec-desc]");
    var recModelEl = selectorWrap.querySelector("[data-rec-model]");
    var recHoistEl = selectorWrap.querySelector("[data-rec-hoist]");
    var recRopeEl = selectorWrap.querySelector("[data-rec-rope]");
    var recWeightEl = selectorWrap.querySelector("[data-rec-weight]");
    var recQuoteBtn = selectorWrap.querySelector("[data-rec-quote-btn]");

    function updateRecommendation() {
      var work = workEl ? workEl.value : "painting";
      var height = heightEl ? heightEl.value : "100";
      var span = spanEl ? spanEl.value : "7.5";
      var duration = durationEl ? durationEl.value : "2 Months";

      var model = "ZLP 800 Galvanized";
      var hoist = "LTD 80 (2 x 1.8 kW)";
      var counterweight = "1000 Kg (40 x 25 Kg)";
      var title = "ZLP 800 Modular Suspended Platform (" + span + " m)";
      var desc =
        "Hot-dip galvanized modular deck with twin LTD 80 traction hoists and LSA 30 anti-tilt safety locks.";

      if (work === "corner" || span === "corner") {
        model = "ZLP 800 L-Shaped Corner";
        title = "90° L-Shaped Corner Suspended Platform";
        desc =
          "Continuous wrap-around corner cradle ideal for high-rise curtain-wall glazing and column cladding without re-rigging.";
      } else if (work === "shaft" || span === "2.0") {
        model = "ZLP 630 / Compact";
        hoist = "LTD 63 / LTD 80 (2 x 1.5 kW)";
        counterweight = "750 – 900 Kg";
        title = "ZLP 630 Compact Lift Shaft & Duct Cradle";
        desc =
          "Narrow-footprint suspended basket engineered for elevator shafts, ducts, chimneys, and tight recesses.";
      } else if (work === "double") {
        model = "Double-Deck 1000 Kg";
        hoist = "LTD 10 (2 x 2.2 kW)";
        counterweight = "1200 Kg (48 x 25 Kg)";
        title = "Double-Deck Facade Access Platform";
        desc =
          "Dual-tier suspended frame allowing upper and lower crews to seal, glaze, or paint simultaneously.";
      }

      var ropeLen = parseInt(height, 10) + 15;
      var ropeSpec = ropeLen + " m x 4 Ropes (9.1 mm GI)";

      if (recTitleEl) recTitleEl.textContent = title;
      if (recDescEl) recDescEl.textContent = desc;
      if (recModelEl) recModelEl.textContent = model;
      if (recHoistEl) recHoistEl.textContent = hoist;
      if (recRopeEl) recRopeEl.textContent = ropeSpec;
      if (recWeightEl) recWeightEl.textContent = counterweight;

      if (recQuoteBtn) {
        recQuoteBtn.setAttribute(
          "data-open-quote",
          title + " — " + height + "m Height (" + duration + ")"
        );
        recQuoteBtn.setAttribute(
          "data-prefill-details",
          "Requirement: " +
            title +
            " | Height: " +
            height +
            " m (" +
            ropeSpec +
            ") | Duration: " +
            duration
        );
      }
    }

    [workEl, heightEl, spanEl, durationEl].forEach(function (el) {
      if (el) el.addEventListener("change", updateRecommendation);
    });
    updateRecommendation();
  }

  // Thumbnail image switcher on detail pages + lightbox zoom
  document.querySelectorAll("[data-gallery]").forEach(function (gallery) {
    var mainImg = gallery.querySelector("[data-gallery-main]");
    var thumbs = gallery.querySelectorAll("[data-gallery-thumb]");
    thumbs.forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        var src = thumb.getAttribute("data-src");
        var alt = thumb.getAttribute("data-alt");
        if (mainImg && src) {
          mainImg.src = src;
          if (alt) mainImg.alt = alt;
        }
        thumbs.forEach(function (t) {
          t.classList.remove("active");
        });
        thumb.classList.add("active");
      });
    });

    if (mainImg) {
      mainImg.addEventListener("click", function () {
        openLightbox(mainImg.src, mainImg.alt);
      });
    }
  });

  // Standalone clickable lightbox images (e.g. system schematic)
  document.querySelectorAll("[data-lightbox-img]").forEach(function (wrap) {
    wrap.addEventListener("click", function () {
      var img = wrap.tagName === "IMG" ? wrap : wrap.querySelector("img");
      if (img) {
        openLightbox(img.src, img.alt);
      }
    });
  });

  // Quote Modal & Lightbox helpers with keyboard focus management
  var quoteModal = document.getElementById("quote-modal");
  var quoteItemInput = document.getElementById("modal-item");
  var quoteDetailsInput = quoteModal
    ? quoteModal.querySelector("[name='details']")
    : null;
  var lightboxModal = document.getElementById("lightbox-modal");
  var lightboxImg = document.getElementById("lightbox-img");
  var lastFocusedEl = null;

  function resetFormUI(form) {
    if (!form) return;
    var resultBox = form.querySelector("[data-result-box]");
    var formFields = form.querySelector("[data-form-fields]");
    if (resultBox) resultBox.classList.remove("visible");
    if (formFields) formFields.style.display = "block";
    form.querySelectorAll(".form-error").forEach(function (err) {
      err.classList.remove("visible");
    });
    if (window.turnstile && typeof window.turnstile.reset === "function") {
      try {
        window.turnstile.reset();
      } catch (e) {}
    }
  }

  window.openQuoteModal = function (itemName, detailsPrefill) {
    if (!quoteModal) return;
    lastFocusedEl = document.activeElement;
    var form = quoteModal.querySelector("[data-enquiry-form]");
    resetFormUI(form);
    if (quoteItemInput) {
      quoteItemInput.value = itemName || "Rope Suspended Platform Rental";
    }
    if (quoteDetailsInput && detailsPrefill) {
      quoteDetailsInput.value = detailsPrefill;
    }
    quoteModal.classList.add("open");
    var firstInput = quoteModal.querySelector("[name='name']");
    if (firstInput) firstInput.focus();
  };

  function openLightbox(src, alt) {
    if (!lightboxModal || !lightboxImg) return;
    lastFocusedEl = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "JCE Suspended Platform Equipment";
    lightboxModal.classList.add("open");
    var closeBtn = lightboxModal.querySelector("[data-close-modal]");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  document.querySelectorAll("[data-open-quote]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openQuoteModal(
        btn.getAttribute("data-open-quote"),
        btn.getAttribute("data-prefill-details")
      );
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      closeModal(btn.closest(".modal-backdrop"));
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach(function (backdrop) {
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) {
        closeModal(backdrop);
      }
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop.open").forEach(function (m) {
        closeModal(m);
      });
    }
  });

  // Static enquiry form handler with strict Indian phone validation, copy & reset
  function normalizeIndianPhone(raw) {
    var digits = (raw || "").replace(/\D/g, "");
    if (digits.length === 12 && digits.indexOf("91") === 0) {
      digits = digits.slice(2);
    } else if (digits.length === 11 && digits.indexOf("0") === 0) {
      digits = digits.slice(1);
    }
    return digits;
  }

  document.querySelectorAll("[data-enquiry-form]").forEach(function (form) {
    var editBtn = form.querySelector("[data-edit-enquiry]");
    if (editBtn) {
      editBtn.addEventListener("click", function () {
        resetFormUI(form);
      });
    }

    form.querySelectorAll("input, textarea, select").forEach(function (ctrl) {
      var clearErr = function () {
        var name = ctrl.getAttribute("name");
        if (!name) return;
        var err = form.querySelector("[data-err='" + name + "']");
        if (err) err.classList.remove("visible");
      };
      if (ctrl.getAttribute("name") === "phone") {
        ctrl.addEventListener("input", function () {
          ctrl.value = (ctrl.value || "").replace(/\D/g, "").slice(0, 10);
        });
      }
      ctrl.addEventListener("input", clearErr);
      ctrl.addEventListener("change", clearErr);
    });

    form.addEventListener("submit", async function (e) {
      e.preventDefault();

      var nameEl = form.querySelector("[name='name']");
      var phoneEl = form.querySelector("[name='phone']");
      var emailEl = form.querySelector("[name='email']");
      var itemEl = form.querySelector("[name='item']");
      var locationEl = form.querySelector("[name='location']");
      var detailsEl = form.querySelector("[name='details']");
      var consentEl = form.querySelector("[name='consent']");
      var turnstileEl = form.querySelector("[name='cf-turnstile-response']");
      var submitBtn = form.querySelector("[data-submit-btn]");

      var valid = true;
      function setErr(errName, show, msg) {
        var err = form.querySelector("[data-err='" + errName + "']");
        if (err) {
          if (msg) err.textContent = msg;
          err.classList.toggle("visible", show);
        }
        if (show) valid = false;
      }

      setErr("server", false, "");

      var nameVal = nameEl ? nameEl.value.trim() : "";
      var phoneDigits = normalizeIndianPhone(phoneEl ? phoneEl.value : "");
      var emailVal = emailEl ? emailEl.value.trim() : "";
      var itemVal = itemEl ? itemEl.value.trim() : "Rope Suspended Platform Rental";
      var locVal = locationEl ? locationEl.value.trim() : "";
      var detailsVal = detailsEl ? detailsEl.value.trim() : "";
      var consentVal = consentEl ? consentEl.checked : true;
      var turnstileToken = turnstileEl ? turnstileEl.value.trim() : "";

      var isValidPhone = /^[6-9]\d{9}$/.test(phoneDigits);
      var isValidEmail =
        !emailVal || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal);

      setErr("name", nameVal.length < 2);
      setErr("phone", !isValidPhone);
      setErr("email", !isValidEmail);
      setErr("details", detailsVal.length < 5);
      setErr("consent", !consentVal);
      setErr("turnstile", !turnstileToken);

      if (!valid) return;

      var originalBtnText = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting Securely...";
      }

      var referenceId = "";
      try {
        var resp = await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: nameVal,
            phone: phoneDigits,
            email: emailVal,
            item: itemVal,
            location: locVal,
            details: detailsVal,
            consent: consentVal,
            turnstileToken: turnstileToken,
            sourcePage: window.location.pathname || "/",
          }),
        });
        var data = await resp.json().catch(function () {
          return {};
        });
        if (!resp.ok || !data.ok) {
          if (data.field) {
            setErr(data.field, true, data.error);
          } else {
            setErr(
              "server",
              true,
              data.error || "Unable to verify and save enquiry. Please retry or use WhatsApp."
            );
          }
          if (window.turnstile && typeof window.turnstile.reset === "function") {
            window.turnstile.reset();
          }
          return;
        }
        referenceId = data.referenceId || "";
      } catch (err) {
        setErr(
          "server",
          true,
          "Network error while reaching secure server. Please call +91 " +
            BUSINESS_PHONE +
            " or retry."
        );
        return;
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }

      var messageLines = [
        referenceId ? "Ref: JCE-" + referenceId : "Rental Enquiry",
        "Equipment: " + itemVal,
        "Name: " + nameVal,
        "Mobile: +91 " + phoneDigits,
        emailVal ? "Email: " + emailVal : "",
        locVal ? "Site: " + locVal : "",
        "Details: " + detailsVal,
      ].filter(Boolean);

      var bodyText = messageLines.join("\n");
      var subject =
        "Enquiry" +
        (referenceId ? " [JCE-" + referenceId + "]" : "") +
        " — " +
        itemVal;
      var mailtoHref =
        "mailto:" +
        BUSINESS_EMAIL +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(bodyText);
      var waHref =
        "https://wa.me/" + BUSINESS_WA + "?text=" + encodeURIComponent(bodyText);

      var resultBox = form.querySelector("[data-result-box]");
      var formFields = form.querySelector("[data-form-fields]");
      if (resultBox) {
        var mailLink = resultBox.querySelector("[data-send-mail]");
        var waLink = resultBox.querySelector("[data-send-wa]");
        var copyBtn = resultBox.querySelector("[data-copy-enquiry]");
        var copyFeedback = resultBox.querySelector("[data-copy-feedback]");
        var summaryEl = resultBox.querySelector("[data-summary]");

        if (mailLink) mailLink.href = mailtoHref;
        if (waLink) waLink.href = waHref;
        if (copyFeedback) copyFeedback.textContent = "";
        if (copyBtn) {
          copyBtn.onclick = function () {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(bodyText).then(
                function () {
                  if (copyFeedback) {
                    copyFeedback.textContent =
                      "Enquiry details copied to clipboard.";
                  }
                },
                function () {
                  if (copyFeedback) {
                    copyFeedback.textContent =
                      "Unable to copy automatically. Use Email or WhatsApp.";
                  }
                }
              );
            }
          };
        }

        if (summaryEl) {
          summaryEl.textContent =
            (referenceId ? "Ref: JCE-" + referenceId + " — " : "") +
            "Saved. Tap WhatsApp or Email below for a fast reply.";
        }
        resultBox.classList.add("visible");
      }
      if (formFields) {
        formFields.style.display = "none";
      }
    });
  });

  // Full 47-Item Catalog Category, Offer Type & Text Filter
  var catalogRoot = document.querySelector("[data-catalog-filter-root]");
  if (catalogRoot) {
    var catButtons = catalogRoot.querySelectorAll("[data-cat-filter]");
    var typeButtons = catalogRoot.querySelectorAll("[data-type-filter]");
    var filterInput = catalogRoot.querySelector("[data-catalog-search]");
    var resetBtns = catalogRoot.querySelectorAll("[data-catalog-reset]");
    var cards = catalogRoot.querySelectorAll(".sales-item-card");
    var countEl = catalogRoot.querySelector("[data-catalog-count]");
    var emptyEl = catalogRoot.querySelector("[data-catalog-empty]");

    var activeCat = "all";
    var activeType = "all";

    function syncButtonGroup(buttons, activeVal, attr) {
      buttons.forEach(function (btn) {
        var match = btn.getAttribute(attr) === activeVal;
        btn.classList.toggle("active", match);
        btn.setAttribute("aria-pressed", String(match));
      });
    }

    function applyCatalogFilter() {
      var q = filterInput ? filterInput.value.trim().toLowerCase() : "";
      var visible = 0;

      cards.forEach(function (card) {
        var cCat = card.getAttribute("data-category") || "";
        var cType = card.getAttribute("data-offer-type") || "";
        var cText = (
          card.getAttribute("data-search-text") ||
          card.textContent ||
          ""
        ).toLowerCase();

        var okCat = activeCat === "all" || cCat === activeCat;
        var okType = activeType === "all" || cType === activeType;
        var okQuery = !q || cText.indexOf(q) !== -1;
        var show = okCat && okType && okQuery;

        card.classList.toggle("is-hidden", !show);
        if (show) visible += 1;
      });

      if (countEl) {
        countEl.textContent =
          "Showing " + visible + " of " + cards.length + " models";
      }
      if (emptyEl) {
        emptyEl.classList.toggle("is-hidden", visible !== 0);
      }
    }

    catButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCat = btn.getAttribute("data-cat-filter") || "all";
        syncButtonGroup(catButtons, activeCat, "data-cat-filter");
        applyCatalogFilter();
      });
    });

    typeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeType = btn.getAttribute("data-type-filter") || "all";
        syncButtonGroup(typeButtons, activeType, "data-type-filter");
        applyCatalogFilter();
      });
    });

    if (filterInput) {
      filterInput.addEventListener("input", applyCatalogFilter);
    }

    resetBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCat = "all";
        activeType = "all";
        if (filterInput) filterInput.value = "";
        syncButtonGroup(catButtons, activeCat, "data-cat-filter");
        syncButtonGroup(typeButtons, activeType, "data-type-filter");
        applyCatalogFilter();
      });
    });

    if (window.location.search) {
      var params = new URLSearchParams(window.location.search);
      var urlCat = params.get("cat");
      var urlType = params.get("type");
      if (
        urlCat &&
        catalogRoot.querySelector('[data-cat-filter="' + urlCat + '"]')
      ) {
        activeCat = urlCat;
        syncButtonGroup(catButtons, activeCat, "data-cat-filter");
      }
      if (
        urlType &&
        catalogRoot.querySelector('[data-type-filter="' + urlType + '"]')
      ) {
        activeType = urlType;
        syncButtonGroup(typeButtons, activeType, "data-type-filter");
      }
    }

    applyCatalogFilter();
  }
})();
