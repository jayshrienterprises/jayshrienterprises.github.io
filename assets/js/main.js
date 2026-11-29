(function () {
  "use strict";

  var BUSINESS_EMAIL = "jayshrienterprises2014@gmail.com";
  var BUSINESS_PHONE = "8591556778";
  var BUSINESS_WA = "918591556778";

  var CATALOG_INDEX = [
    {
      title: "Rope Suspended Platform On Rent",
      category: "Rental Service",
      url: "rental-platforms.html#rope-suspended-platform",
    },
    {
      title: "ZLP 800 Galvanized Suspended Cradle Rental",
      category: "Rental Service",
      url: "rental-platforms.html#zlp800-galvanized-cradle",
    },
    {
      title: "Double Deck & Corner Suspended Platform",
      category: "Rental Service",
      url: "rental-platforms.html#double-deck-platform",
    },
    {
      title: "ZLP 630 Compact Lift Duct Cradle Rental",
      category: "Rental Service",
      url: "rental-platforms.html#zlp630-compact-cradle",
    },
    {
      title: "Cradle Machine 75m - 150m Rental & Setup",
      category: "Cradle Machine",
      url: "cradle-machines.html#cradle-machine-zlp800",
    },
    {
      title: "LTD8 Electric Hoist & Centrifugal Safety Lock",
      category: "Hoist & Safety",
      url: "cradle-machines.html#hoist-safety-lock",
    },
    {
      title: "3-Phase Control Panel & Overload Limiter",
      category: "Control System",
      url: "cradle-machines.html#control-panel",
    },
    {
      title: "Facade Access Suspended Platform System",
      category: "Facade Access",
      url: "facade-access.html#facade-access-system",
    },
    {
      title: "Roof Outrigger Rigging & Counterweight Kit",
      category: "Roof Rigging",
      url: "facade-access.html#roof-rigging-system",
    },
  ];

  // Mobile menu toggle
  document.querySelectorAll("[data-nav-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetId = btn.getAttribute("data-nav-toggle");
      var nav = document.getElementById(targetId);
      if (nav) {
        nav.classList.toggle("open");
      }
    });
  });

  // Client-side search suggest
  document.querySelectorAll("[data-search-input]").forEach(function (input) {
    var box = input.parentElement.querySelector("[data-search-suggest]");
    if (!box) return;

    function renderMatches(query) {
      var q = query.trim().toLowerCase();
      if (!q) {
        box.classList.remove("open");
        box.innerHTML = "";
        return;
      }
      var matches = CATALOG_INDEX.filter(function (item) {
        return (
          item.title.toLowerCase().indexOf(q) !== -1 ||
          item.category.toLowerCase().indexOf(q) !== -1
        );
      });
      if (!matches.length) {
        box.innerHTML =
          '<a href="enquiry.html"><strong>Request Custom Equipment</strong><span>Ask Jayshri Enterprises on +91 ' +
          BUSINESS_PHONE +
          "</span></a>";
      } else {
        box.innerHTML = matches
          .map(function (item) {
            return (
              '<a href="' +
              item.url +
              '"><strong>' +
              item.title +
              "</strong><span>" +
              item.category +
              "</span></a>"
            );
          })
          .join("");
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

    document.addEventListener("click", function (e) {
      if (!input.parentElement.contains(e.target)) {
        box.classList.remove("open");
      }
    });
  });

  // Hero slider
  var heroSlides = document.querySelectorAll(".hero-slide");
  var heroDots = document.querySelectorAll(".hero-dot");
  if (heroSlides.length) {
    var currentSlide = 0;
    var slideTimer = null;

    function showSlide(index) {
      currentSlide = (index + heroSlides.length) % heroSlides.length;
      heroSlides.forEach(function (s, i) {
        s.classList.toggle("active", i === currentSlide);
      });
      heroDots.forEach(function (d, i) {
        d.classList.toggle("active", i === currentSlide);
      });
    }

    heroDots.forEach(function (dot, idx) {
      dot.addEventListener("click", function () {
        showSlide(idx);
        restartAuto();
      });
    });

    function restartAuto() {
      if (slideTimer) clearInterval(slideTimer);
      slideTimer = setInterval(function () {
        showSlide(currentSlide + 1);
      }, 4500);
    }
    restartAuto();
  }

  // Thumbnail image switcher on detail pages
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

  // Quote Modal & Lightbox helpers
  var quoteModal = document.getElementById("quote-modal");
  var quoteItemInput = document.getElementById("modal-item");
  var lightboxModal = document.getElementById("lightbox-modal");
  var lightboxImg = document.getElementById("lightbox-img");

  window.openQuoteModal = function (itemName) {
    if (!quoteModal) return;
    if (quoteItemInput) {
      quoteItemInput.value = itemName || "Rope Suspended Platform Rental";
    }
    var resultBox = quoteModal.querySelector("[data-result-box]");
    var formFields = quoteModal.querySelector("[data-form-fields]");
    if (resultBox) resultBox.classList.remove("visible");
    if (formFields) formFields.style.display = "block";
    quoteModal.classList.add("open");
  };

  function openLightbox(src, alt) {
    if (!lightboxModal || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "Suspended Platform";
    lightboxModal.classList.add("open");
  }

  document.querySelectorAll("[data-open-quote]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openQuoteModal(btn.getAttribute("data-open-quote"));
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var modal = btn.closest(".modal-backdrop");
      if (modal) modal.classList.remove("open");
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach(function (backdrop) {
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) {
        backdrop.classList.remove("open");
      }
    });
  });

  // Static enquiry form handler (generates mailto + WhatsApp links)
  document.querySelectorAll("[data-enquiry-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var nameEl = form.querySelector("[name='name']");
      var phoneEl = form.querySelector("[name='phone']");
      var emailEl = form.querySelector("[name='email']");
      var itemEl = form.querySelector("[name='item']");
      var locationEl = form.querySelector("[name='location']");
      var detailsEl = form.querySelector("[name='details']");

      var valid = true;
      function setErr(field, errName, show) {
        var err = form.querySelector("[data-err='" + errName + "']");
        if (err) err.classList.toggle("visible", show);
        if (show) valid = false;
      }

      var nameVal = nameEl ? nameEl.value.trim() : "";
      var phoneVal = phoneEl ? phoneEl.value.replace(/\D/g, "") : "";
      var emailVal = emailEl ? emailEl.value.trim() : "";
      var itemVal = itemEl ? itemEl.value.trim() : "Rope Suspended Platform Rental";
      var locVal = locationEl ? locationEl.value.trim() : "Mumbai";
      var detailsVal = detailsEl ? detailsEl.value.trim() : "";

      setErr(nameEl, "name", nameVal.length < 2);
      setErr(phoneEl, "phone", phoneVal.length < 10);
      setErr(detailsEl, "details", detailsVal.length < 5);

      if (!valid) return;

      var messageLines = [
        "Rental Enquiry for Jayshri Enterprises",
        "--------------------------------------",
        "Service / Platform: " + itemVal,
        "Name: " + nameVal,
        "Phone: +91 " + phoneVal,
        emailVal ? "Customer Email: " + emailVal : "",
        locVal ? "Site Location: " + locVal : "",
        "Requirement Details: " + detailsVal,
      ].filter(Boolean);

      var bodyText = messageLines.join("\n");
      var subject = "Rental Quote Request: " + itemVal + " (" + nameVal + ")";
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
        var summaryEl = resultBox.querySelector("[data-summary]");
        if (mailLink) mailLink.href = mailtoHref;
        if (waLink) waLink.href = waHref;
        if (summaryEl) {
          summaryEl.textContent =
            "Prepared enquiry for " +
            itemVal +
            " (" +
            nameVal +
            ", +91 " +
            phoneVal +
            "). Choose Email or WhatsApp below to send it directly to Jayshri Enterprises.";
        }
        resultBox.classList.add("visible");
      }
      if (formFields) {
        formFields.style.display = "none";
      }
    });
  });
})();
