(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  /* ---------- Theme toggle ---------- */
  var toggle = document.getElementById("themeToggle");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-bs-theme", theme);
    var dark = theme === "dark";
    var nextLabel = dark ? "Switch to light mode" : "Switch to dark mode";
    toggle.setAttribute("aria-label", nextLabel);
    toggle.setAttribute("title", nextLabel);
    toggle.setAttribute("aria-pressed", String(dark));
  }

  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  toggle.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Mobile navbar auto-close ---------- */
  var navMenu = document.getElementById("navMenu");
  if (navMenu && window.bootstrap && window.bootstrap.Collapse) {
    navMenu.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        if (navMenu.classList.contains("show")) {
          window.bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
        }
      });
    });
  }

  /* ---------- Scroll reveal animations ---------- */
  var revealTargets = document.querySelectorAll("#about .row, #projects .section-title, #projects .section-intro, #projectGrid .project, #contact .row");
  var projectCards = document.querySelectorAll("#projectGrid .project");

  projectCards.forEach(function (card, index) {
    card.style.setProperty("--reveal-delay", (index * 70) + "ms");
  });

  revealTargets.forEach(function (el) {
    el.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- Contact form validation ---------- */
  var form = document.getElementById("contactForm");
  var status = document.getElementById("formStatus");
  var counter = document.getElementById("messageCount");
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var rules = {
    name: function (v) {
      if (!v) return "Enter your name.";
      if (v.length < 2) return "Your name needs at least 2 characters.";
      return "";
    },
    email: function (v) {
      if (!v) return "Enter your email address.";
      if (!emailPattern.test(v)) return "Enter a valid email, for example name@example.com.";
      return "";
    },
    subject: function (v) {
      if (!v) return "Enter a subject.";
      if (v.length < 3) return "The subject needs at least 3 characters.";
      return "";
    },
    message: function (v) {
      if (!v) return "Write a message.";
      if (v.length < 10) return "Write at least 10 characters so I understand what you need (" + v.length + " so far).";
      if (v.length > 1000) return "Message must be 1000 characters or fewer.";
      return "";
    }
  };

  function clearStatus() {
    status.className = "form-status mb-0";
    status.textContent = "";
  }

  function showStatus(type, message) {
    clearStatus();
    status.classList.add(type);

    var svgNS = "http://www.w3.org/2000/svg";
    var icon = document.createElementNS(svgNS, "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("width", "18");
    icon.setAttribute("height", "18");
    icon.setAttribute("fill", "none");
    icon.setAttribute("stroke", "currentColor");
    icon.setAttribute("stroke-width", "2.2");
    icon.setAttribute("stroke-linecap", "round");
    icon.setAttribute("stroke-linejoin", "round");
    icon.setAttribute("aria-hidden", "true");

    if (type === "ok") {
      var circle = document.createElementNS(svgNS, "path");
      circle.setAttribute("d", "M22 11.08V12a10 10 0 1 1-5.93-9.14");
      var checkPath = document.createElementNS(svgNS, "polyline");
      checkPath.setAttribute("points", "22 4 12 14.01 9 11.01");
      icon.appendChild(circle);
      icon.appendChild(checkPath);
    } else {
      var errCircle = document.createElementNS(svgNS, "circle");
      errCircle.setAttribute("cx", "12");
      errCircle.setAttribute("cy", "12");
      errCircle.setAttribute("r", "10");
      var line1 = document.createElementNS(svgNS, "line");
      line1.setAttribute("x1", "12");
      line1.setAttribute("y1", "8");
      line1.setAttribute("x2", "12");
      line1.setAttribute("y2", "12");
      var line2 = document.createElementNS(svgNS, "line");
      line2.setAttribute("x1", "12");
      line2.setAttribute("y1", "16");
      line2.setAttribute("x2", "12.01");
      line2.setAttribute("y2", "16");
      icon.appendChild(errCircle);
      icon.appendChild(line1);
      icon.appendChild(line2);
    }

    status.appendChild(icon);
    status.appendChild(document.createTextNode(message));
  }

  function check(field) {
    var input = form.elements[field];
    var error = document.getElementById(field + "Error");
    var msg = rules[field](input.value.trim());
    error.textContent = msg;
    input.classList.toggle("is-invalid", msg !== "");
    input.classList.toggle("is-valid", msg === "");
    input.setAttribute("aria-invalid", msg !== "" ? "true" : "false");
    input.setAttribute("aria-describedby", field + "Error");
    return msg === "";
  }

  Object.keys(rules).forEach(function (field) {
    var input = form.elements[field];
    input.addEventListener("blur", function () { check(field); });
    input.addEventListener("input", function () {
      if (input.classList.contains("is-invalid") || input.classList.contains("is-valid")) {
        check(field);
      }
      if (field === "message") counter.textContent = input.value.length + " / 1000";
      if (status.classList.contains("ok")) clearStatus();
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearStatus();

    var firstInvalid = null;
    Object.keys(rules).forEach(function (field) {
      if (!check(field) && !firstInvalid) firstInvalid = form.elements[field];
    });

    if (firstInvalid) {
      firstInvalid.focus();
      showStatus("bad", "Fix the highlighted fields and try again.");
      return;
    }

    showStatus("ok", "Thank you, your message has been received.");
    form.reset();
    counter.textContent = "0 / 1000";
    Array.prototype.forEach.call(form.elements, function (el) {
      el.classList.remove("is-valid", "is-invalid");
      el.removeAttribute("aria-invalid");
    });
  });
})();
