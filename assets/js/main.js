(function () {
  "use strict";

  var BUSINESS_EMAIL = "info@jayshrienterprises.in";
  var BUSINESS_PHONE = "8591556778";
  var BUSINESS_WA = "918591556778";

  var CATALOG_INDEX = [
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

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "light"
          : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {}
    });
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
        "Rental Enquiry — Jayshri Enterprises (JCE)",
        referenceId ? "Reference ID: JCE-" + referenceId : "",
        "GSTIN: 27CDTPD1536Q1ZX",
        "------------------------------------------",
        "Equipment / Service: " + itemVal,
        "Customer Name: " + nameVal,
        "Mobile: +91 " + phoneDigits,
        emailVal ? "Email: " + emailVal : "",
        locVal ? "Site Location: " + locVal : "",
        "Requirement Details: " + detailsVal,
      ].filter(Boolean);

      var bodyText = messageLines.join("\n");
      var subject =
        "Rental Quote Request" +
        (referenceId ? " [JCE-" + referenceId + "]" : "") +
        ": " +
        itemVal +
        " (" +
        nameVal +
        ")";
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
            (referenceId ? "Reference JCE-" + referenceId + " saved securely! " : "Enquiry saved securely! ") +
            "Prepared quote request for " +
            itemVal +
            " (" +
            nameVal +
            ", +91 " +
            phoneDigits +
            "). Click Open in WhatsApp or Send Email below for instant dispatch desk response.";
        }
        resultBox.classList.add("visible");
      }
      if (formFields) {
        formFields.style.display = "none";
      }
    });
  });
})();
