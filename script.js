(function () {
  "use strict";

  // The address that receives messages from the contact form.
  var CONTACT_EMAIL = "";

  /* ---------- Theme toggle ---------- */
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-bs-theme", theme);
    var dark = theme === "dark";
    toggle.textContent = dark ? "Light mode" : "Dark mode";
    toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    toggle.setAttribute("aria-pressed", String(dark));
  }

  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  toggle.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  document.getElementById("year").textContent = new Date().getFullYear();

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
      if (v.length < 20) return "Write at least 20 characters so I understand what you need (" + v.length + " so far).";
      return "";
    }
  };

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
      if (input.classList.contains("is-invalid")) check(field);
      if (field === "message") counter.textContent = input.value.length + " / 1000";
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.className = "form-status mb-0";
    status.textContent = "";

    var firstInvalid = null;
    Object.keys(rules).forEach(function (field) {
      if (!check(field) && !firstInvalid) firstInvalid = form.elements[field];
    });

    if (firstInvalid) {
      firstInvalid.focus();
      status.classList.add("bad");
      status.textContent = "Fix the highlighted fields and try again.";
      return;
    }

    if (!CONTACT_EMAIL) {
      status.classList.add("bad");
      status.textContent = "Add your email to CONTACT_EMAIL in script.js to enable sending.";
      return;
    }

    var body = "Name: " + form.elements.name.value.trim() +
               "\nEmail: " + form.elements.email.value.trim() +
               "\n\n" + form.elements.message.value.trim();
    window.location.href = "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(form.elements.subject.value.trim()) +
      "&body=" + encodeURIComponent(body);

    status.classList.add("ok");
    status.textContent = "Your email app is opening with the message ready to send.";
    form.reset();
    counter.textContent = "0 / 1000";
    Array.prototype.forEach.call(form.elements, function (el) {
      el.classList.remove("is-valid", "is-invalid");
      el.removeAttribute("aria-invalid");
    });
  });
})();

