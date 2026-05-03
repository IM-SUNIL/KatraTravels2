(function () {
  "use strict";

  var PHONE = "9906130577";
  var WA_BASE = "https://wa.me/91" + PHONE;

  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }

  function qsa(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function initNav() {
    var toggle = qs(".nav-toggle");
    var panel = qs(".nav-panel");
    var links = qsa(".nav-links a");

    if (!toggle || !panel) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      panel.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      setOpen(open);
    });

    panel.addEventListener("click", function (e) {
      if (e.target === panel) setOpen(false);
    });

    links.forEach(function (a) {
      a.addEventListener("click", function () {
        setOpen(false);
      });
    });

    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  function initSmoothScroll() {
    qsa('a[href^="#"]').forEach(function (a) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      a.addEventListener("click", function (e) {
        var el = document.getElementById(id.slice(1));
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  function initLightbox() {
    var items = qsa("[data-lightbox]");
    if (!items.length) return;

    var overlay = document.createElement("div");
    overlay.className = "lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Image preview");

    var img = document.createElement("img");
    img.alt = "";

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "lightbox-close";
    closeBtn.innerHTML = "&times;";
    closeBtn.setAttribute("aria-label", "Close");

    overlay.appendChild(img);
    overlay.appendChild(closeBtn);
    document.body.appendChild(overlay);

    function openLb(src, alt) {
      img.src = src;
      img.alt = alt || "";
      overlay.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    function closeLb() {
      overlay.classList.remove("is-open");
      img.removeAttribute("src");
      document.body.style.overflow = "";
    }

    items.forEach(function (item) {
      item.addEventListener("click", function () {
        var i = item.querySelector("img");
        if (i) openLb(i.src, i.alt);
      });
    });

    closeBtn.addEventListener("click", closeLb);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeLb();
    });

    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.classList.contains("is-open"))
        closeLb();
    });
  }

  function initGalleryFilters() {
    var buttons = qsa(".filter-btn");
    var galleryItems = qsa(".gallery-item");
    if (!buttons.length || !galleryItems.length) return;

    function applyFilter(cat) {
      galleryItems.forEach(function (item) {
        var itemCat = item.getAttribute("data-category") || "";
        var show = cat === "all" || itemCat === cat;
        item.hidden = !show;
      });
      buttons.forEach(function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-filter") === cat);
      });
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyFilter(btn.getAttribute("data-filter") || "all");
      });
    });

    applyFilter("all");
  }

  function initContactForm() {
    var form = qs("#contact-form");
    if (!form) return;

    var success = qs(".form-success");

    function showError(group, message) {
      group.classList.add("has-error");
      var err = group.querySelector(".form-error");
      if (err) err.textContent = message;
    }

    function clearErrors() {
      qsa(".form-group", form).forEach(function (g) {
        g.classList.remove("has-error");
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearErrors();
      if (success) success.classList.remove("is-visible");

      var name = qs("#name", form);
      var phone = qs("#phone", form);
      var dest = qs("#destination", form);
      var message = qs("#message", form);

      var ok = true;
      if (!name || !name.value.trim()) {
        showError(name.closest(".form-group"), "Please enter your name.");
        ok = false;
      }
      if (!phone || !phone.value.trim()) {
        showError(phone.closest(".form-group"), "Please enter your phone number.");
        ok = false;
      } else {
        var digits = phone.value.replace(/\D/g, "");
        if (digits.length < 10 || digits.length > 15) {
          showError(phone.closest(".form-group"), "Enter a valid phone number.");
          ok = false;
        }
      }
      if (!dest || !dest.value) {
        showError(dest.closest(".form-group"), "Please select a destination.");
        ok = false;
      }
      if (!message || !message.value.trim()) {
        showError(message.closest(".form-group"), "Please add a short message.");
        ok = false;
      }

      if (!ok) return;

      var text =
        "Hello Katra Travels,%0A%0A" +
        "Name: " +
        encodeURIComponent(name.value.trim()) +
        "%0APhone: " +
        encodeURIComponent(phone.value.trim()) +
        "%0ADestination: " +
        encodeURIComponent(dest.value) +
        "%0AMessage: " +
        encodeURIComponent(message.value.trim());

      window.open(WA_BASE + "?text=" + text, "_blank");

      if (success) success.classList.add("is-visible");
      form.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    initSmoothScroll();
    initLightbox();
    initGalleryFilters();
    initContactForm();
  });

  window.KATRA_TRAVELS = { PHONE: PHONE, whatsappUrl: WA_BASE };
})();
