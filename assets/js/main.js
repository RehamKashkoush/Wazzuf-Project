/* ============================================================
   WAZZUF — shared behaviour for every page
   navbar auth state, mobile menu, toast, scroll-reveal
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
  wzRenderAuthState();
  wzWireMobileMenu();
  wzWireScrollReveal();
  wzWireNavbarScrollShadow();
  wzWireNotifications();
});

/* Subtle elevation on the sticky navbar once the page scrolls —
   a small cue that the header is now floating above content. */
function wzWireNavbarScrollShadow() {
  var nav = document.querySelector(".navbar");
  if (!nav) return;
  function update() {
    nav.classList.toggle("scrolled", window.scrollY > 4);
  }
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* Swap "Login / Register" links for an avatar + logout once a user
   is signed in. Runs on every page since the navbar is repeated. */
function wzRenderAuthState() {
  var user = wzGetUser();
  document.querySelectorAll("[data-auth-slot]").forEach(function (slot) {
    if (user) {
      slot.innerHTML =
        '<a href="profile.html" class="nav-user">' +
        '<div class="avatar">' +
        wzInitials(user.name) +
        "</div>" +
        "<span>" +
        user.name.split(" ")[0] +
        "</span>" +
        "</a>" +
        '<button class="btn ghost sm" data-logout>Logout</button>';
    } else {
      slot.innerHTML =
        '<div class="auth-links">' +
        '<a href="login.html" class="btn outline sm">Login</a>' +
        '<a href="register.html" class="btn sm">Register</a>' +
        "</div>";
    }
  });
  document.querySelectorAll("[data-mobile-auth-slot]").forEach(function (slot) {
    if (user) {
      slot.innerHTML =
        '<a href="profile.html">My Profile</a>' +
        "<button data-logout>Logout</button>";
    } else {
      slot.innerHTML =
        '<a href="login.html">Login</a><a href="register.html">Register</a>';
    }
  });
  document.querySelectorAll("[data-logout]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      wzLogout();
      wzToast("You've been logged out");
      setTimeout(function () {
        window.location.href = "index.html";
      }, 700);
    });
  });
}

function wzWireMobileMenu() {
  var toggle = document.querySelector("[data-nav-toggle]");
  var menu = document.querySelector("[data-mobile-menu]");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    toggle.classList.toggle("active", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.innerHTML = open
      ? '<svg class="icon"><use href="#i-x"/></svg>'
      : '<svg class="icon"><use href="#i-menu"/></svg>';
  });
}

/* Entrance animation is now handled purely by CSS (see .fade-up in
   style.css) so it always plays on paint regardless of scroll
   position. This stub is kept so existing calls stay harmless. */
function wzWireScrollReveal() {}

/* Small toast used across pages after saves, submits, logouts, etc. */
var wzToastTimer = null;
function wzToast(message, tone) {
  var el = document.querySelector("[data-toast]");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("data-toast", "");
    document.body.appendChild(el);
  }
  var iconId = tone === "error" ? "i-alert" : "i-check-circle";
  el.innerHTML =
    '<svg class="icon" style="' +
    (tone === "error" ? "color:#F87171" : "") +
    '"><use href="#' +
    iconId +
    '"/></svg><span>' +
    message +
    "</span>";
  el.classList.add("show");
  clearTimeout(wzToastTimer);
  wzToastTimer = setTimeout(function () {
    el.classList.remove("show");
  }, 2600);
}

/* Shared job card markup + bookmark wiring — used by home, jobs,
   job-details (similar jobs) and anywhere else a job grid appears. */
function wzJobCardHTML(job) {
  var saved = wzIsSaved(job.id);
  return (
    '<a href="job-details.html?id=' +
    job.id +
    '" class="card job-card fade-up">' +
    (job.posted <= 2
      ? '<span class="chip new new-chip">NEW</span>'
      : '<button class="bookmark-btn' +
        (saved ? " saved" : "") +
        '" data-bookmark="' +
        job.id +
        '" aria-label="Save job">' +
        '<svg class="icon" style="width:16px;height:16px"><use href="#' +
        (saved ? "i-bookmark-fill" : "i-bookmark") +
        '"/></svg>' +
        "</button>") +
    '<div class="top-row">' +
    '<div class="badge sm ' +
    job.badge +
    '">' +
    (job.badge === "google"
      ? '<svg class="icon" style="width:20px;height:20px"><use href="#i-google"/></svg>'
      : job.badgeLabel) +
    "</div>" +
    '<div><div class="title">' +
    job.title +
    '</div><div class="company">' +
    job.company +
    "</div></div>" +
    "</div>" +
    '<div class="meta">' +
    '<span><svg class="icon" style="width:12px;height:12px"><use href="#i-pin"/></svg>' +
    job.location +
    "</span>" +
    '<span><svg class="icon" style="width:12px;height:12px"><use href="#i-clock"/></svg>' +
    job.type +
    "</span>" +
    "</div>" +
    "</a>"
  );
}

function wzWireBookmarkButtons(root) {
  (root || document)
    .querySelectorAll("[data-bookmark]")
    .forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        var id = btn.getAttribute("data-bookmark");
        var nowSaved = wzToggleSaved(id);
        btn.classList.toggle("saved", nowSaved);
        btn
          .querySelector("use")
          .setAttribute("href", nowSaved ? "#i-bookmark-fill" : "#i-bookmark");
        wzToast(nowSaved ? "Job saved" : "Removed from saved jobs");
      });
    });
}

/* Animated count-up used on the homepage stats strip */
function wzAnimateCount(el, target, duration) {
  var start = 0;
  var startTime = null;
  function step(ts) {
    if (!startTime) startTime = ts;
    var progress = Math.min((ts - startTime) / duration, 1);
    var eased = 1 - Math.pow(1 - progress, 3);
    var value = Math.floor(start + (target - start) * eased);
    el.textContent = value.toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString();
  }
  requestAnimationFrame(step);
}

/* ============================================================
   Notifications
   A small client-side notification center shared by every page.
   It is powered by the same localStorage state as applications
   and saved jobs, so the bell is actually useful in the demo.
   ============================================================ */

function wzWireNotifications() {
  var buttons = document.querySelectorAll('[aria-label="Notifications"]');
  if (!buttons.length) return;

  buttons.forEach(function (button) {
    // Avoid wiring the same button more than once.
    if (button.dataset.notificationsWired === "true") return;
    button.dataset.notificationsWired = "true";

    var panel = wzBuildNotificationPanel(button);
    button.parentNode.insertBefore(panel, button.nextSibling);

    button.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();

      document
        .querySelectorAll(".notification-panel.open")
        .forEach(function (other) {
          if (other !== panel) other.classList.remove("open");
        });

      panel.classList.toggle("open");

      if (panel.classList.contains("open")) {
        wzMarkNotificationsRead();
        wzUpdateNotificationDots();
      }
    });
  });

  document.addEventListener("click", function (event) {
    if (!event.target.closest(".notification-wrap")) {
      document
        .querySelectorAll(".notification-panel.open")
        .forEach(function (panel) {
          panel.classList.remove("open");
        });
    }
  });

  wzUpdateNotificationDots();
}

function wzBuildNotificationPanel(button) {
  var wrap = document.createElement("div");
  wrap.className = "notification-wrap";

  // Move the button into a wrapper so the dropdown is positioned correctly.
  var parent = button.parentNode;
  parent.insertBefore(wrap, button);
  wrap.appendChild(button);

  var panel = document.createElement("div");
  panel.className = "notification-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Notifications");

  panel.innerHTML =
    '<div class="notification-head">' +
    '<div><strong>Notifications</strong><span class="notification-count"></span></div>' +
    '<button type="button" class="notification-clear">Mark all as read</button>' +
    "</div>" +
    '<div class="notification-list"></div>';

  wrap.appendChild(panel);

  panel
    .querySelector(".notification-clear")
    .addEventListener("click", function (event) {
      event.stopPropagation();
      wzMarkNotificationsRead();
      wzRenderNotifications(panel);
      wzUpdateNotificationDots();
    });

  wzRenderNotifications(panel);
  return panel;
}

function wzGetNotifications() {
  var notifications = [];
  var user = typeof wzGetUser === "function" ? wzGetUser() : null;

  if (!user) {
    return [
      {
        id: "guest",
        title: "Welcome to Wazzuf",
        text: "Log in to receive updates about your applications.",
        time: "Now",
        icon: "i-bell",
      },
    ];
  }

  var apps = [];
  try {
    apps = JSON.parse(localStorage.getItem("wazzuf_applications") || "[]");
  } catch (e) {
    apps = [];
  }

  var email = String(user.email || "").toLowerCase();

  apps
    .filter(function (app) {
      return !app.email || String(app.email).toLowerCase() === email;
    })
    .slice(-5)
    .reverse()
    .forEach(function (app) {
      notifications.push({
        id: "application-" + (app.id || app.jobId || Math.random()),
        title: "Application submitted",
        text:
          (app.jobTitle || app.title || "Your job application") +
          " is now in your applications.",
        time: app.appliedAt || "Recently",
        icon: "i-check-circle",
      });
    });

  if (!notifications.length) {
    notifications.push({
      id: "empty",
      title: "You're all caught up",
      text: "No new notifications right now.",
      time: "Now",
      icon: "i-bell",
    });
  }

  return notifications;
}

function wzRenderNotifications(panel) {
  var list = panel.querySelector(".notification-list");
  var count = panel.querySelector(".notification-count");
  var notifications = wzGetNotifications();
  var read = localStorage.getItem("wazzuf_notifications_read") === "true";

  var unreadCount = read
    ? 0
    : notifications.filter(function (n) {
        return n.id !== "empty";
      }).length;

  count.textContent = unreadCount ? unreadCount : "";

  list.innerHTML = notifications
    .map(function (n) {
      return (
        '<div class="notification-item' +
        (read ? "" : " unread") +
        '">' +
        '<div class="notification-icon">' +
        '<svg class="icon"><use href="#' +
        n.icon +
        '"/></svg>' +
        "</div>" +
        '<div class="notification-content">' +
        '<div class="notification-title">' +
        wzEscapeHTML(n.title) +
        "</div>" +
        '<div class="notification-text">' +
        wzEscapeHTML(n.text) +
        "</div>" +
        '<div class="notification-time">' +
        wzEscapeHTML(String(n.time)) +
        "</div>" +
        "</div>" +
        "</div>"
      );
    })
    .join("");
}

function wzMarkNotificationsRead() {
  localStorage.setItem("wazzuf_notifications_read", "true");
  document.querySelectorAll(".notification-panel").forEach(function (panel) {
    wzRenderNotifications(panel);
  });
}

function wzUpdateNotificationDots() {
  var read = localStorage.getItem("wazzuf_notifications_read") === "true";
  document
    .querySelectorAll('[aria-label="Notifications"] .dot')
    .forEach(function (dot) {
      dot.style.display = read ? "none" : "";
    });
}

function wzEscapeHTML(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
