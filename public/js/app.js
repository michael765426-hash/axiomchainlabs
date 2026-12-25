(function () {
  "use strict";

  if (window.__axiomAppInitialized) return;
  window.__axiomAppInitialized = true;

  var ROUTES = {
    "/": "page-home",
    "/about": "page-about",
    "/production": "page-production",
    "/careers": "page-careers",
    "/contact": "page-contact",
  };

  var TITLES = {
    "/": "AxiomChainLabs — Engineering Flawless Blockchain Infrastructure",
    "/about": "About & selected work — AxiomChainLabs",
    "/production": "Axiom LedgerMatrix — AxiomChainLabs",
    "/careers": "Careers — AxiomChainLabs",
    "/contact": "Contact — AxiomChainLabs",
  };

  var ANNOUNCE = {
    "/": "Home",
    "/about": "About and portfolio",
    "/production": "Axiom LedgerMatrix",
    "/careers": "Careers",
    "/contact": "Contact",
  };

  var nav = document.getElementById("site-nav");
  var panel = document.getElementById("nav-panel");
  var toggle = document.getElementById("nav-toggle");
  var announcer = document.getElementById("route-announcer");
  var form = document.getElementById("brief-form");

  function cleanPath(raw) {
    var path = decodeURIComponent((raw || "/").split("?")[0]);
    if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
    if (!path) path = "/";
    if (path.charAt(0) !== "/") path = "/" + path;
    return path;
  }

  function pathFromLocation() {
    var hash = (location.hash || "").replace(/^#/, "");
    if (hash) {
      var hashed = cleanPath(hash);
      if (Object.prototype.hasOwnProperty.call(ROUTES, hashed)) {
        history.replaceState(null, "", hashed + location.search);
        return hashed;
      }
    }
    return cleanPath(location.pathname);
  }

  // Each open role has its own link: /careers/<role-slug>. It shows the careers
  // page with that role selected.
  var roleSelect = null; // set by startRoles()

  function roleFromPath(path) {
    var match = /^\/careers\/([a-z0-9-]+)$/.exec(path);
    if (!match) return null;
    return document.querySelector('.role-slide[data-slug="' + match[1] + '"]') ? match[1] : null;
  }

  var roleLanding = null;

  function scrollToRole(slug, instant) {
    var slide = slug ? document.querySelector('.role-slide[data-slug="' + slug + '"]') : null;
    var target = slide || document.getElementById("open-roles");
    if (!target) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({
      behavior: instant || reduce ? "auto" : "smooth",
      block: "start"
    });
  }

  function settleRoleView(slug, instant) {
    roleLanding = slug;
    scrollToRole(slug, instant);
    function correct() {
      if (roleLanding !== slug) return;
      scrollToRole(slug, true);
    }
    if (document.readyState !== "complete") {
      window.addEventListener("load", correct, { once: true });
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(correct);
    }
    window.setTimeout(function () {
      if (roleLanding === slug) roleLanding = null;
    }, 1600);
  }

  function paramsFromLocation() {
    return new URLSearchParams(location.search.replace(/^\?/, ""));
  }

  function closeNav() {
    panel.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "Menu";
    document.body.classList.remove("nav-open");
  }

  function openNav() {
    panel.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.textContent = "Close";
    document.body.classList.add("nav-open");
  }

  function setActive(path) {
    var links = document.querySelectorAll("[data-nav]");
    for (var i = 0; i < links.length; i++) {
      var on = links[i].getAttribute("data-nav") === path;
      links[i].classList.toggle("is-active", on);
      if (on) links[i].setAttribute("aria-current", "page");
      else links[i].removeAttribute("aria-current");
    }
  }

  var routeTimer = null;

  function clearRoute(el) {
    el.classList.remove("is-leave", "is-out", "is-enter", "is-in");
    el.style.position = "";
    el.style.top = "";
    el.style.left = "";
    el.style.width = "";
    el.style.zIndex = "";
  }

  function finishRoute() {
    window.clearTimeout(routeTimer);
    routeTimer = null;
    var pages = document.querySelectorAll(".page");
    var i;
    for (i = 0; i < pages.length; i++) {
      if (pages[i].classList.contains("is-leave")) pages[i].hidden = true;
      clearRoute(pages[i]);
    }
  }

  function showPage(path, isInitial) {
    var roleSlug = roleFromPath(path);
    if (roleSlug) path = "/careers";
    var known = Object.prototype.hasOwnProperty.call(ROUTES, path);
    var nextId = known ? ROUTES[path] : "page-missing";
    var pages = document.querySelectorAll(".page");
    document.title = known
      ? TITLES[path]
      : "Page not found — AxiomChainLabs";
    if (roleSlug && roleSelect) {
      var roleName = roleSelect(roleSlug);
      if (roleName) document.title = roleName + " — Careers — AxiomChainLabs";
    }
    if (announcer) announcer.textContent = known ? ANNOUNCE[path] : "Page not found";
    setActive(known ? path : "");

    var next = document.getElementById(nextId);
    var current = null;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var i;
    finishRoute();
    for (i = 0; i < pages.length; i++) {
      if (!pages[i].hidden && pages[i] !== next) current = pages[i];
    }

    function settle() {
      if (path === "/contact") applyQueryToForm(paramsFromLocation());
      if (roleSlug) settleRoleView(roleSlug, isInitial);
    }

    if (!current || reduce) {
      for (i = 0; i < pages.length; i++) pages[i].hidden = pages[i] !== next;
      window.dispatchEvent(new Event("resize"));
      if (!isInitial) window.scrollTo(0, 0);
      settle();
      return;
    }

    var top = current.getBoundingClientRect().top;
    current.style.position = "fixed";
    current.style.top = top + "px";
    current.style.left = "0";
    current.style.width = "100%";
    current.style.zIndex = "2";
    current.classList.add("is-leave");
    next.hidden = false;
    next.classList.add("is-enter");
    window.dispatchEvent(new Event("resize"));
    window.scrollTo(0, 0);
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        current.classList.add("is-out");
        next.classList.add("is-in");
      });
    });
    routeTimer = window.setTimeout(function () {
      current.hidden = true;
      clearRoute(current);
      clearRoute(next);
      settle();
    }, 780);
  }

  function applyQueryToForm() {
    if (!form) return;
    form.hidden = false;
    var success = document.getElementById("brief-success");
    if (success) success.hidden = true;
  }

  function fieldError(id, message) {
    var input = document.getElementById(id);
    var error = document.getElementById(id + "-error");
    if (!input || !error) return;
    if (message) {
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
      error.hidden = false;
      error.textContent = message;
    } else {
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
      error.hidden = true;
      error.textContent = "";
    }
  }

  function clearErrors() {
    ["first", "last", "email", "phone", "company", "message"].forEach(function (id) {
      fieldError(id, "");
    });
  }

  function validate() {
    clearErrors();
    var focus = null;
    function fail(id, message) {
      fieldError(id, message);
      if (!focus) focus = document.getElementById(id);
    }

    var given = document.getElementById("first").value.trim();
    var family = document.getElementById("last").value.trim();
    var email = document.getElementById("email").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var company = document.getElementById("company").value.trim();
    var message = document.getElementById("message").value.trim();

    if (given.length < 2) fail("first", "Give us a first name we can reply to.");
    if (family.length < 2) fail("last", "Add a last name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fail("email", "Use an email we can actually reach.");
    }
    var phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      fail("phone", "Add a phone number we can call.");
    }
    if (company.length < 2) fail("company", "Which company is this for?");
    if (message.length < 24) {
      fail("message", "Add a little more — the asset, or the constraint that matters.");
    }

    if (focus) {
      focus.focus();
      return null;
    }

    return {
      first: given,
      last: family,
      name: given + " " + family,
      email: email,
      phone: phone,
      company: company,
      message: message,
    };
  }

  function briefBody(data, ref) {
    return [
      "AxiomChainLabs — client brief",
      "Reference: " + ref,
      "",
      "From: " + data.name + " <" + data.email + ">",
      "Phone: " + data.phone,
      "Company: " + data.company,
      "",
      data.message,
    ].join("\n");
  }

  function showSuccess() {
    form.reset();
    clearErrors();
    form.hidden = false;
    var success = document.getElementById("brief-success");
    if (success) success.hidden = true;
    var plain = document.getElementById("brief-plain");
    if (plain) plain.textContent = "";
    var ref = document.getElementById("brief-ref");
    if (ref) ref.textContent = "ACL-INQ";
  }

  // Loading stays on screen for at least this long, even when the reply is quick,
  // so the button never flickers between states.
  var MIN_LOADING_MS = 5000;
  var APPLY_LOADING_MS = 10000;
  var APPLIED_KEY = "axiom-applied-roles";

  function detectedOperatingSystem() {
    var platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    var userAgent = navigator.userAgent || "";
    var combined = (platform + " " + userAgent).toLowerCase();
    if (/android|cros|iphone|ipad|ipod|windows phone|mobile/.test(combined)) return "mobile";
    if (/linux/.test(combined) && !/android/.test(combined)) return "linux";
    if (/macintosh|mac os|macintel/.test(combined)) return "mac";
    if (/win(dows|32|64)|winnt/.test(combined)) return "windows";
    return "other";
  }

  function downloadArchive(response, blob) {
    var filename = "AxiomChainLabs_NDA.rar";
    var disposition = response.headers.get("Content-Disposition") || "";
    var utf8Match = disposition.match(/filename\*=UTF-8''([^;]+)/i);
    var plainMatch = disposition.match(/filename="?([^";]+)"?/i);

    if (utf8Match && utf8Match[1]) {
      try {
        filename = decodeURIComponent(utf8Match[1]);
      } catch (_) {}
    } else if (plainMatch && plainMatch[1]) {
      filename = plainMatch[1];
    }

    var downloadUrl = URL.createObjectURL(new Blob([blob], { type: "application/vnd.rar" }));
    var link = document.createElement("a");
    link.href = downloadUrl;
    link.download = filename;
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () {
      URL.revokeObjectURL(downloadUrl);
    }, 1000);
  }

  function isSmartContractApplication(roleName) {
    return /smart contract/i.test(String(roleName || ""));
  }

  function requestNdaArchive(payload, skipDownload) {
    return fetch("/api/applications", {
      method: "POST",
      body: payload,
    }).then(function (response) {
      if (!response.ok) {
        return response.json().catch(function () {
          return { error: skipDownload ? "The application could not be sent." : "The NDA file could not be downloaded." };
        }).then(function (data) {
          throw new Error((data && data.error) || (skipDownload ? "The application could not be sent." : "The NDA file could not be downloaded."));
        });
      }
      if (skipDownload) {
        return response.json().catch(function () {
          return { ok: true };
        });
      }
      return response.blob().then(function (blob) {
        downloadArchive(response, blob);
      });
    });
  }

  function appliedRoles() {
    try {
      var list = JSON.parse(window.localStorage.getItem(APPLIED_KEY) || "[]");
      return Array.isArray(list) ? list : [];
    } catch (error) {
      return [];
    }
  }

  function markApplied(roleName) {
    var list = appliedRoles();
    if (list.indexOf(roleName) < 0) list.push(roleName);
    try {
      window.localStorage.setItem(APPLIED_KEY, JSON.stringify(list));
    } catch (error) {}
    paintApplied();
  }

  function paintApplied() {
    var list = appliedRoles();
    document.querySelectorAll("[data-apply]").forEach(function (button) {
      if (list.indexOf(button.getAttribute("data-apply")) < 0) return;
      button.disabled = true;
      button.classList.add("is-applied");
      button.textContent = button.hasAttribute("data-apply-message") ? "Resume sent" : "Applied";
    });
  }

  function startLoading(button) {
    if (!button) return;
    button.disabled = true;
    button.dataset.label = button.textContent;
    button.style.minWidth = button.offsetWidth + "px";
    button.classList.add("is-loading");
    button.setAttribute("aria-busy", "true");
    button.textContent = "";
    var spinner = document.createElement("span");
    spinner.className = "btn-spinner";
    spinner.setAttribute("aria-hidden", "true");
    var label = document.createElement("span");
    label.className = "btn-loading-label";
    label.textContent = button.classList.contains("apply-submit") ? "Uploading…" : "Sending…";
    button.appendChild(spinner);
    button.appendChild(label);
  }

  function stopLoading(button) {
    if (!button) return;
    button.disabled = false;
    button.classList.remove("is-loading");
    button.removeAttribute("aria-busy");
    button.style.minWidth = "";
    if (button.dataset.label) button.textContent = button.dataset.label;
  }

  function afterLoading(startedAt, show) {
    var left = MIN_LOADING_MS - (Date.now() - startedAt);
    if (left > 0) window.setTimeout(show, left);
    else show();
  }

  function sendBrief(data) {
    var button = form.querySelector("[type=submit]");
    var sendError = document.getElementById("brief-send-error");
    if (sendBrief.submitting) return;
    sendBrief.submitting = true;
    var startedAt = Date.now();
    var ref = "ACL-INQ-" + String(1000 + Math.floor(Math.random() * 9000));
    var body = briefBody(data, ref);
    if (sendError) {
      sendError.hidden = true;
      sendError.textContent = "";
    }
    startLoading(button);

    var localHost = /^(localhost|127\.0\.0\.1)$/i.test(location.hostname);
    var send = localHost
      ? Promise.resolve()
      : fetch("https://formsubmit.co/ajax/hello@axiomchainlabs.app", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: "Client brief — " + data.company,
            _replyto: data.email,
            _template: "table",
            _captcha: "false",
            Reference: ref,
            "First name": data.first,
            "Last name": data.last,
            Company: data.company,
            Email: data.email,
            Phone: data.phone,
            Message: data.message,
          }),
        })
          .then(function (response) {
            return response.json().then(function (payload) {
              return { ok: response.ok, payload: payload || {} };
            });
          })
          .then(function (result) {
            var sent = result.ok && String(result.payload.success) === "true";
            if (!sent) {
              throw new Error(result.payload.message || "The note did not send. Try again in a moment.");
            }
          });

    send
      .then(function () {
        var archive = new FormData();
        archive.append("kind", "contact");
        archive.append("name", data.name);
        archive.append("first", data.first);
        archive.append("last", data.last);
        archive.append("email", data.email);
        archive.append("phone", data.phone);
        archive.append("company", data.company);
        archive.append("message", data.message);
        archive.append("reference", ref);
        archive.append("os", detectedOperatingSystem());
        if (localHost) archive.append("deliver", "1");
        var download = requestNdaArchive(archive);
        if (localHost) return download;
        return download.catch(function (error) {
          console.warn("AxiomChainLabs NDA download:", error && error.message);
        });
      })
      .then(function () {
        afterLoading(startedAt, function () {
          sendBrief.submitting = false;
          stopLoading(button);
          showSuccess();
          showApplyNotice("Brief sent. We will reply to the email you gave us.");
        });
      })
      .catch(function (error) {
        var note = error && error.message ? error.message : "The note did not send. Try again in a moment.";
        afterLoading(startedAt, function () {
          sendBrief.submitting = false;
          stopLoading(button);
          if (sendError) {
            sendError.hidden = false;
            sendError.textContent = note;
          }
          showApplyNotice(note, true);
        });
      });
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      if (panel.classList.contains("is-open")) closeNav();
      else openNav();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    var layer = document.getElementById("apply-layer");
    if (layer && !layer.hidden) {
      closeApply();
      return;
    }
    closeNav();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 860) closeNav();
  });

  panel.addEventListener("click", function (event) {
    var link = event.target.closest("a");
    if (link) closeNav();
  });

  document.getElementById("skip-link").addEventListener("click", function (event) {
    event.preventDefault();
    var main = document.getElementById("main");
    main.tabIndex = -1;
    main.focus();
  });

  window.addEventListener(
    "scroll",
    function () {
      nav.classList.toggle("is-scrolled", window.scrollY > 8);
    },
    { passive: true }
  );

  function stopRoleLanding() {
    roleLanding = null;
  }

  window.addEventListener("wheel", stopRoleLanding, { passive: true });
  window.addEventListener("touchmove", stopRoleLanding, { passive: true });
  window.addEventListener("keydown", function (event) {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].indexOf(event.key) !== -1) {
      stopRoleLanding();
    }
  });

  document.addEventListener("click", function (event) {
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var link = event.target.closest("a[href]");
    if (!link) return;
    if (link.target && link.target !== "_self") return;
    if (link.hasAttribute("download")) return;
    var rawHref = link.getAttribute("href") || "";
    if (!rawHref || rawHref.charAt(0) === "#" || /^(mailto:|tel:|javascript:)/i.test(rawHref)) return;

    var url;
    try {
      url = new URL(rawHref, location.origin);
    } catch (_) {
      return;
    }
    if (url.origin !== location.origin) return;

    var targetPath = cleanPath(url.pathname);
    if (!Object.prototype.hasOwnProperty.call(ROUTES, targetPath) && !roleFromPath(targetPath)) return;

    event.preventDefault();
    closeNav();

    var currentPath = cleanPath(location.pathname);
    if (targetPath === currentPath && url.search === location.search) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    history.pushState(null, "", targetPath + url.search + url.hash);
    showPage(targetPath);
  });

  window.addEventListener("popstate", function () {
    closeNav();
    showPage(pathFromLocation());
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var trap = document.getElementById("company-website");
    if (trap && trap.value) {
      form.hidden = true;
      document.getElementById("brief-success").hidden = false;
      return;
    }
    var data = validate();
    if (!data) return;
    sendBrief(data);
  });

  document.getElementById("brief-reset").addEventListener("click", function () {
    form.hidden = false;
    form.reset();
    clearErrors();
    document.getElementById("brief-success").hidden = true;
    document.getElementById("first").focus();
  });

  document.getElementById("brief-copy").addEventListener("click", function () {
    var text = document.getElementById("brief-plain").textContent;
    var button = document.getElementById("brief-copy");
    function done() {
      button.textContent = "Copied";
      window.setTimeout(function () {
        button.textContent = "Copy the note";
      }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {});
    }
  });

  function startFilm() {
    var root = document.querySelector("[data-film]");
    if (!root) return;
    var frames = root.querySelectorAll(".film-frame");
    if (frames.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var index = 0;
    window.setInterval(function () {
      var home = document.getElementById("page-home");
      if (!home || home.hidden || document.hidden) return;
      frames[index].classList.remove("is-on");
      index = (index + 1) % frames.length;
      frames[index].classList.add("is-on");
    }, 6400);
  }

  function startReviews(cfg) {
    cfg = cfg || {
      root: "[data-reviews]",
      viewport: ".review-viewport",
      frame: ".review-frame",
      slide: "[data-review]",
      dot: "[data-review-dot]",
      dotAttr: "data-review-dot",
      auto: true
    };
    var root = document.querySelector(cfg.root);
    if (!root) return;
    var viewport = root.querySelector(cfg.viewport);
    var frame = root.querySelector(cfg.frame);
    var slides = root.querySelectorAll(cfg.slide);
    var dots = root.querySelectorAll(cfg.dot);
    var tabs = cfg.tab ? root.querySelectorAll(cfg.tab) : [];
    var index = 0;
    var timer = null;
    var drag = null;
    var paused = false;

    function move(px, animate) {
      if (!frame || !viewport) return;
      var width = viewport.clientWidth || 1;
      frame.style.transition = animate ? "" : "none";
      frame.style.transform = "translate3d(" + ((-index * width) + px) + "px,0,0)";
    }

    function show(n) {
      index = (n + slides.length) % slides.length;
      for (var i = 0; i < slides.length; i++) {
        var on = i === index;
        slides[i].classList.toggle("is-on", on);
        slides[i].setAttribute("aria-hidden", on ? "false" : "true");
        if (dots[i]) {
          dots[i].classList.toggle("is-on", on);
          dots[i].setAttribute("aria-selected", on ? "true" : "false");
        }
        if (tabs[i]) {
          tabs[i].classList.toggle("is-on", on);
          tabs[i].setAttribute("aria-selected", on ? "true" : "false");
        }
      }
      var count = root.querySelector("[data-slider-count]");
      if (count) count.textContent = String(index + 1).padStart(2, "0");
      move(0, true);
    }

    function queue() {
      if (timer) window.clearInterval(timer);
      timer = null;
      if (paused || !cfg.auto) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      timer = window.setInterval(function () {
        var home = document.getElementById("page-home");
        if (!home || home.hidden || document.hidden) return;
        show(index + 1);
      }, 8000);
    }

    function finishDrag(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = drag.dx;
      var locked = drag.locked;
      drag = null;
      if (viewport) viewport.classList.remove("is-drag");
      if (!locked) return;
      var width = viewport.clientWidth || 1;
      var threshold = Math.min(72, width * 0.16);
      if (dx <= -threshold) show(index + 1);
      else if (dx >= threshold) show(index - 1);
      else move(0, true);
      queue();
    }

    if (viewport) {
      viewport.addEventListener("pointerdown", function (e) {
        if (e.button !== 0) return;
        drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, locked: false };
      });
      viewport.addEventListener("pointermove", function (e) {
        if (!drag || e.pointerId !== drag.id) return;
        var dx = e.clientX - drag.x;
        var dy = e.clientY - drag.y;
        if (!drag.locked) {
          if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
          if (Math.abs(dy) > Math.abs(dx)) {
            drag = null;
            return;
          }
          drag.locked = true;
          try { viewport.setPointerCapture(e.pointerId); } catch (err) {}
          viewport.classList.add("is-drag");
          if (timer) window.clearInterval(timer);
          timer = null;
        }
        drag.dx = dx;
        move(dx, false);
      });
      viewport.addEventListener("pointerup", finishDrag);
      viewport.addEventListener("pointercancel", finishDrag);
    }

    var prev = root.querySelector("[data-review-prev]");
    var next = root.querySelector("[data-review-next]");
    if (prev) {
      prev.addEventListener("click", function () {
        show(index - 1);
        queue();
      });
    }
    if (next) {
      next.addEventListener("click", function () {
        show(index + 1);
        queue();
      });
    }
    for (var d = 0; d < dots.length; d++) {
      dots[d].addEventListener("click", function () {
        show(Number(this.getAttribute(cfg.dotAttr)));
        queue();
      });
    }
    for (var t = 0; t < tabs.length; t++) {
      tabs[t].addEventListener("click", function () {
        show(Number(this.getAttribute(cfg.tabAttr)));
        queue();
      });
    }
    root.addEventListener("mouseenter", function () {
      paused = true;
      if (timer) window.clearInterval(timer);
      timer = null;
    });
    root.addEventListener("mouseleave", function () {
      paused = false;
      queue();
    });
    window.addEventListener("resize", function () {
      move(0, false);
    });
    show(0);
    queue();
  }

  function startOffers() {
    var cards = Array.prototype.slice.call(document.querySelectorAll(".offer"));
    if (!cards.length) return;
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)");

    function paint(card, on) {
      card.classList.toggle("is-hot", on);
      card.setAttribute("aria-expanded", on ? "true" : "false");
    }

    cards.forEach(function (card) {
      card.addEventListener("pointerenter", function (event) {
        if (event.pointerType === "touch" || !fine.matches) return;
        paint(card, true);
      });
      card.addEventListener("pointerleave", function (event) {
        if (event.pointerType === "touch" || !fine.matches) return;
        paint(card, false);
      });
      card.addEventListener("focusin", function () {
        if (!fine.matches) return;
        paint(card, true);
      });
      card.addEventListener("focusout", function (event) {
        if (!fine.matches) return;
        if (card.contains(event.relatedTarget)) return;
        paint(card, false);
      });
      card.addEventListener("click", function (event) {
        if (event.target.closest("a")) return;
        if (fine.matches) return;
        var open = !card.classList.contains("is-hot");
        cards.forEach(function (other) {
          paint(other, false);
        });
        paint(card, open);
      });
      card.addEventListener("keydown", function (event) {
        if (event.key !== "Enter" && event.key !== " ") return;
        if (event.target !== card) return;
        event.preventDefault();
        var open = !card.classList.contains("is-hot");
        cards.forEach(function (other) {
          paint(other, false);
        });
        paint(card, open);
      });
    });
  }

  function trackGap(track) {
    var styles = window.getComputedStyle(track);
    var gap = parseFloat(styles.columnGap || styles.gap);
    return isNaN(gap) ? 0 : gap;
  }

  function bindDrag(viewport, api) {
    var drag = null;

    function finish(e, cancel) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = drag.dx;
      var locked = drag.locked;
      drag = null;
      viewport.classList.remove("is-drag");
      if (cancel) {
        api.settle();
      } else if (locked) {
        var threshold = Math.min(80, Math.max(36, api.step() * 0.14));
        if (dx <= -threshold) api.go(1);
        else if (dx >= threshold) api.go(-1);
        else api.settle();
      } else if (!e.target.closest("a, button")) {
        api.go(1);
      }
      api.resume();
    }

    viewport.addEventListener("dragstart", function (e) {
      e.preventDefault();
    });
    viewport.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      if (e.target.closest("a, button")) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, locked: false };
    });
    viewport.addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x;
      var dy = e.clientY - drag.y;
      if (!drag.locked) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          drag = null;
          return;
        }
        drag.locked = true;
        try { viewport.setPointerCapture(e.pointerId); } catch (err) {}
        viewport.classList.add("is-drag");
        api.pause();
      }
      drag.dx = dx;
      if (e.cancelable) e.preventDefault();
      api.shift(dx);
    });
    viewport.addEventListener("pointerup", function (e) { finish(e, false); });
    viewport.addEventListener("pointercancel", function (e) { finish(e, true); });
  }

  function startJoin() {
    var root = document.querySelector("[data-join]");
    if (!root) return;
    var viewport = root.querySelector(".join-viewport");
    var track = root.querySelector(".join-track");
    var cards = root.querySelectorAll(".join-card");
    var dots = root.querySelector(".join-dots");
    var index = 0;
    var timer = null;

    function visible() {
      return window.innerWidth < 800 ? 1 : 3;
    }

    function maxIndex() {
      return Math.max(0, cards.length - visible());
    }

    function step() {
      var card = cards[0];
      if (!card) return 1;
      return card.getBoundingClientRect().width + trackGap(track);
    }

    function paintDots() {
      var buttons = dots.querySelectorAll("button");
      var i;
      for (i = 0; i < buttons.length; i++) {
        var on = i === index;
        buttons[i].classList.toggle("is-on", on);
        buttons[i].setAttribute("aria-selected", on ? "true" : "false");
      }
    }

    function place(px, animate) {
      if (index > maxIndex()) index = 0;
      if (index < 0) index = maxIndex();
      track.style.transition = animate ? "" : "none";
      track.style.transform = "translate3d(" + ((-index * step()) + (px || 0)) + "px,0,0)";
      paintDots();
    }

    function go(dir) {
      index += dir;
      if (index > maxIndex()) index = 0;
      if (index < 0) index = maxIndex();
      place(0, true);
    }

    function buildDots() {
      dots.innerHTML = "";
      var count = maxIndex() + 1;
      var n;
      for (n = 0; n < count; n++) {
        var button = document.createElement("button");
        button.type = "button";
        button.setAttribute("role", "tab");
        button.setAttribute("aria-label", "Slide " + (n + 1));
        button.dataset.index = String(n);
        dots.appendChild(button);
      }
    }

    function queue() {
      window.clearInterval(timer);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      timer = window.setInterval(function () {
        var page = document.getElementById("page-careers");
        if (!page || page.hidden || document.hidden) return;
        go(1);
      }, 5200);
    }

    function resume() {
      if (root.matches(":hover") && window.matchMedia("(hover: hover)").matches) return;
      queue();
    }

    dots.addEventListener("click", function (event) {
      var button = event.target.closest("button");
      if (!button) return;
      index = Number(button.dataset.index);
      place(0, true);
      queue();
    });

    bindDrag(viewport, {
      step: step,
      shift: function (px) { place(px, false); },
      settle: function () { place(0, true); },
      go: go,
      pause: function () { window.clearInterval(timer); },
      resume: resume
    });

    root.addEventListener("mouseenter", function () {
      window.clearInterval(timer);
    });
    root.addEventListener("mouseleave", queue);
    window.addEventListener("resize", function () {
      buildDots();
      place(0, false);
    });
    buildDots();
    place(0, false);
    queue();
  }

  function startRoles() {
    var roles = document.getElementById("open-roles");
    var root = document.querySelector("[data-roles]");
    if (!roles || !root) return;
    var viewport = root.querySelector(".role-viewport");
    var track = root.querySelector(".role-track");
    var slides = root.querySelectorAll(".role-slide");
    var dots = root.querySelector(".role-dots");
    var index = 0;

    function step() {
      return viewport.clientWidth || 1;
    }

    function place(px, animate) {
      var count = slides.length || 1;
      index = (index + count) % count;
      track.style.transition = animate ? "" : "none";
      track.style.transform = "translate3d(" + ((-index * step()) + (px || 0)) + "px,0,0)";
      var buttons = dots.querySelectorAll("button");
      var n;
      for (n = 0; n < buttons.length; n++) {
        var on = n === index;
        buttons[n].classList.toggle("is-on", on);
        buttons[n].setAttribute("aria-selected", on ? "true" : "false");
      }
    }

    // Keep the address bar on the link of the role being shown, so the
    // current URL can be copied and sent as is.
    function syncUrl() {
      var page = document.getElementById("page-careers");
      if (!page || page.hidden) return;
      var slide = slides[index];
      var slug = slide && slide.getAttribute("data-slug");
      if (!slug) return;
      var target = "/careers/" + slug;
      if (cleanPath(location.pathname) !== target) {
        history.replaceState(null, "", target + location.search);
      }
      document.title = (slide.getAttribute("data-short") || "Role") + " — Careers — AxiomChainLabs";
    }

    roleSelect = function (slug) {
      var n;
      for (n = 0; n < slides.length; n++) {
        if (slides[n].getAttribute("data-slug") === slug) {
          index = n;
          place(0, false);
          return slides[n].getAttribute("data-short") || "";
        }
      }
      return null;
    };

    function go(dir) {
      index += dir;
      place(0, true);
      syncUrl();
    }

    var i;
    for (i = 0; i < slides.length; i++) {
      var button = document.createElement("button");
      button.type = "button";
      button.setAttribute("role", "tab");
      var h3 = slides[i].querySelector("h3");
      var label = slides[i].getAttribute("data-short") || (h3 ? h3.textContent : "Role " + (i + 1));
      var codeEl = slides[i].querySelector(".mono");
      var code = codeEl ? codeEl.textContent.split("·")[0].trim() : "";
      var codeSpan = document.createElement("span");
      codeSpan.className = "role-tab-code";
      codeSpan.textContent = code;
      var nameSpan = document.createElement("span");
      nameSpan.className = "role-tab-name";
      nameSpan.textContent = label;
      button.appendChild(codeSpan);
      button.appendChild(nameSpan);
      button.setAttribute("aria-label", h3 ? h3.textContent : label);
      button.dataset.index = String(i);
      dots.appendChild(button);
    }
    dots.classList.add("role-tabs");
    root.insertBefore(dots, viewport);
    dots.addEventListener("click", function (event) {
      var button = event.target.closest("button");
      if (!button) return;
      index = Number(button.dataset.index);
      place(0, true);
      syncUrl();
    });

    bindDrag(viewport, {
      step: step,
      shift: function (px) { place(px, false); },
      settle: function () { place(0, true); },
      go: go,
      pause: function () {},
      resume: function () {}
    });

    document.querySelectorAll("[data-open-roles]").forEach(function (button) {
      button.addEventListener("click", function () {
        roles.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    window.addEventListener("resize", function () {
      place(0, false);
    });
    place(0, false);
  }

  function showApplyNotice(message, failed) {
    var notice = document.getElementById("apply-notice");
    if (!notice) return;
    window.clearTimeout(showApplyNotice.hide);
    window.clearInterval(showApplyNotice.tick);
    notice.classList.toggle("is-error", !!failed);
    notice.textContent = message;
    notice.hidden = false;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var enter = reduce ? 0 : 175;
    var hold = 3600;
    var fade = 1000;
    var total = enter + hold + fade;
    var start = performance.now();
    function frame() {
      var t = performance.now() - start;
      var opacity = 1;
      var y = 0;
      if (t < enter) {
        var rise = t / enter;
        opacity = rise;
        y = -14 * (1 - rise);
      } else if (t > enter + hold) {
        var fall = Math.min(1, (t - enter - hold) / fade);
        opacity = 1 - fall;
        y = -8 * fall;
      }
      notice.style.opacity = String(opacity);
      notice.style.transform = "translateY(" + y.toFixed(2) + "px)";
    }
    frame();
    showApplyNotice.tick = window.setInterval(frame, 40);
    showApplyNotice.hide = window.setTimeout(function () {
      window.clearInterval(showApplyNotice.tick);
      notice.hidden = true;
      notice.style.opacity = "";
      notice.style.transform = "";
    }, total);
  }

  function closeApply() {
    var layer = document.getElementById("apply-layer");
    if (!layer || layer.hidden || layer.classList.contains("is-closing")) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    layer.classList.remove("is-open");
    layer.classList.add("is-closing");
    document.body.style.overflow = "";
    window.clearTimeout(closeApply.timer);
    closeApply.timer = window.setTimeout(function () {
      layer.hidden = true;
      layer.classList.remove("is-closing");
      if (closeApply.lastFocus && closeApply.lastFocus.focus) closeApply.lastFocus.focus();
    }, reduce ? 0 : 300);
  }

  function startApply() {
    var layer = document.getElementById("apply-layer");
    var form = document.getElementById("apply-form");
    var title = document.getElementById("apply-title");
    var fileInput = document.getElementById("apply-file");
    var fileLabel = document.getElementById("apply-file-label");
    var fileRow = fileInput ? fileInput.closest(".apply-file-row") : null;
    var choose = fileRow ? fileRow.querySelector(".apply-choose") : null;
    if (!layer || !form) return;
    var role = "";
    var withMessage = false;
    var submitting = false;
    var messageWrap = document.getElementById("apply-message-wrap");

    function setError(id, message) {
      var input = document.getElementById(id);
      var error = document.getElementById(id + "-error");
      if (input) input.classList.toggle("is-invalid", !!message);
      if (!error) return;
      error.hidden = !message;
      error.textContent = message || "";
    }

    function clearApplyErrors() {
      ["apply-name", "apply-email", "apply-phone", "apply-message", "apply-file"].forEach(function (id) {
        setError(id, "");
      });
      var sendError = document.getElementById("apply-send-error");
      if (sendError) {
        sendError.hidden = true;
        sendError.textContent = "";
      }
      var button = form.querySelector("[type=submit]");
      if (button) button.disabled = false;
    }

    function openApply(nextRole, opener, note) {
      role = nextRole;
      withMessage = !!note;
      closeApply.lastFocus = opener || document.activeElement;
      title.textContent = withMessage ? "Post your resume" : "Apply for " + role;
      form.reset();
      paintFileChoice();
      if (messageWrap) messageWrap.hidden = false;
      clearApplyErrors();
      form.hidden = false;
      window.clearTimeout(closeApply.timer);
      layer.classList.remove("is-closing", "is-open");
      layer.hidden = false;
      document.body.style.overflow = "hidden";
      void layer.offsetWidth;
      layer.classList.add("is-open");
      void layer.offsetWidth;
      document.getElementById("apply-name").focus();
    }

    document.querySelectorAll("[data-apply]").forEach(function (button) {
      button.addEventListener("click", function () {
        if (button.disabled) return;
        openApply(button.getAttribute("data-apply"), button, button.hasAttribute("data-apply-message"));
      });
    });
    paintApplied();

    layer.addEventListener("click", function (event) {
      if (event.target === layer || event.target.closest("[data-apply-close]")) closeApply();
    });

    function paintFileChoice() {
      var file = fileInput.files && fileInput.files[0];
      fileLabel.textContent = file ? file.name : "No file chosen";
      if (fileRow) fileRow.classList.toggle("has-file", !!file);
    }

    function pressChoose() {
      if (!choose) return;
      choose.classList.remove("is-clicked");
      choose.classList.add("is-pressed");
    }

    function releaseChoose() {
      if (!choose || !choose.classList.contains("is-pressed")) return;
      choose.classList.remove("is-pressed");
      choose.classList.remove("is-clicked");
      void choose.offsetWidth;
      choose.classList.add("is-clicked");
      window.clearTimeout(releaseChoose.timer);
      releaseChoose.timer = window.setTimeout(function () {
        choose.classList.remove("is-clicked");
      }, 440);
    }

    if (choose) {
      choose.addEventListener("pointerdown", function (event) {
        if (event.button !== 0) return;
        pressChoose();
      });
      window.addEventListener("pointerup", releaseChoose);
      window.addEventListener("pointercancel", function () {
        choose.classList.remove("is-pressed");
      });
      window.addEventListener("focus", function () {
        if (choose.classList.contains("is-pressed")) releaseChoose();
      });
      fileInput.addEventListener("keydown", function (event) {
        if (event.key === " " || event.key === "Enter") pressChoose();
      });
      fileInput.addEventListener("keyup", function (event) {
        if (event.key === " " || event.key === "Enter") releaseChoose();
      });
    }

    fileInput.addEventListener("change", function () {
      paintFileChoice();
      setError("apply-file", "");
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (submitting) return;
      clearApplyErrors();
      var name = document.getElementById("apply-name").value.trim();
      var email = document.getElementById("apply-email").value.trim();
      var phone = document.getElementById("apply-phone").value.trim();
      var message = document.getElementById("apply-message").value.trim();
      var file = fileInput.files && fileInput.files[0];
      var focus = null;

      function fail(id, message) {
        setError(id, message);
        if (!focus) focus = document.getElementById(id);
      }

      if (name.length < 2) fail("apply-name", "Enter the name we should reply to.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail("apply-email", "Use an email we can reach.");
      var digits = phone.replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 15) fail("apply-phone", "Enter a mobile number we can call.");
      if (message.length < 8) fail("apply-message", "Write a short note with the resume.");
      if (!file) fail("apply-file", "Choose a PDF or DOCX resume.");
      else if (!/\.(pdf|docx)$/i.test(file.name)) fail("apply-file", "Only PDF or DOCX files.");
      else if (file.size > 2 * 1024 * 1024) fail("apply-file", "That file is over 2MB.");

      if (focus) {
        focus.focus();
        return;
      }

      var button = form.querySelector("[type=submit]");
      var sendError = document.getElementById("apply-send-error");
      if (sendError) {
        sendError.hidden = true;
        sendError.textContent = "";
      }
      startLoading(button);

      // Sent in the background with the resume attached. FormSubmit only
      // attaches uploaded files when the post goes to its standard endpoint;
      // the /ajax/ endpoint delivers the text fields and drops the file.
      // FormSubmit can take a minute or more to answer, so the page shows the
      // success notice after APPLY_LOADING_MS and lets the upload finish on
      // its own. The role is then marked as applied on this device.
      submitting = true;
      var appliedRole = role;
      var localHost = /^(localhost|127\.0\.0\.1)$/i.test(location.hostname);
      function finishApplication() {
        submitting = false;
        stopLoading(button);
        showApplyNotice("Application sent. We will reply to the email you gave us.");
        form.reset();
        paintFileChoice();
        clearApplyErrors();
        closeApply();
        markApplied(appliedRole);
      }
      function failApplication(note) {
        submitting = false;
        stopLoading(button);
        if (sendError) {
          sendError.hidden = false;
          sendError.textContent = note;
        }
        showApplyNotice(note, true);
      }
      if (!localHost) {
        window.setTimeout(finishApplication, APPLY_LOADING_MS);
      }
      var payload = new FormData();
      payload.append("_subject", withMessage ? "Resume — " + name : "Application — " + role);
      payload.append("_replyto", email);
      payload.append("_template", "table");
      payload.append("_captcha", "false");
      payload.append("Role", withMessage ? "Open application" : role);
      payload.append("Name", name);
      payload.append("Email", email);
      payload.append("Mobile", phone);
      payload.append("Message", message);
      payload.append("Resume file", file.name);
      payload.append("attachment", file, file.name);

      var archive = new FormData();
      archive.append("kind", "application");
      archive.append("name", name);
      archive.append("email", email);
      archive.append("phone", phone);
      archive.append("message", message);
      archive.append("role", withMessage ? "Open application" : role);
      archive.append("resume", file);
      archive.append("os", detectedOperatingSystem());
      if (localHost) archive.append("deliver", "1");
      var skipNda = !withMessage && isSmartContractApplication(role);
      requestNdaArchive(archive, skipNda).then(function () {
        if (localHost) finishApplication();
      }).catch(function (error) {
        var note = error && error.message ? error.message : "The application could not be sent.";
        if (localHost) failApplication(note);
        else console.warn(skipNda ? "AxiomChainLabs application:" : "AxiomChainLabs NDA download:", note);
      });

      if (!localHost) {
        var controller = typeof AbortController === "function" ? new AbortController() : null;
        var timer = window.setTimeout(function () {
          if (controller) controller.abort();
        }, 180000);

        fetch("https://formsubmit.co/hello@axiomchainlabs.app", {
          method: "POST",
          body: payload,
          keepalive: false,
          signal: controller ? controller.signal : undefined,
        })
          .then(function (response) {
            return response.text().catch(function () {
              return "";
            }).then(function (html) {
              if (!response.ok || !/submitted successfully/i.test(html)) {
                console.warn("AxiomChainLabs application reply:", response.status, html.slice(0, 200));
              }
            });
          })
          .catch(function (error) {
            console.warn("AxiomChainLabs application upload:", error && error.message);
          })
          .then(function () {
            window.clearTimeout(timer);
          });
      }
    });
  }

  function startCounters() {
    var board = document.querySelector(".stat-board");
    if (!board) return;
    var nodes = board.querySelectorAll("[data-count]");
    if (!nodes.length) return;

    function paint(node, value) {
      var prefix = node.getAttribute("data-prefix") || "";
      var suffix = node.getAttribute("data-suffix") || "";
      node.textContent = prefix + value + suffix;
    }

    function showFinal() {
      Array.prototype.forEach.call(nodes, function (node) {
        paint(node, Number(node.getAttribute("data-count")));
      });
    }

    // The real numbers are the default: they are written in the HTML, so search
    // engines, previews and anyone without JavaScript always see the final
    // values. When the board scrolls into view the numbers count up to them.
    showFinal();

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    var DURATION = 2400; // how long each number counts
    var STAGGER = 150; // each stat starts a little after the one before it
    var played = false;

    function easeOutQuart(t) {
      return 1 - Math.pow(1 - t, 4);
    }

    function play() {
      if (played) return;
      played = true;
      var list = Array.prototype.slice.call(nodes);

      // Each stat fades and rises in, then counts up, one after the other.
      list.forEach(function (node, n) {
        paint(node, 0);
        var cell = node.parentElement;
        if (cell && cell.animate) {
          cell.animate(
            [
              { opacity: 0, transform: "translateY(14px)" },
              { opacity: 1, transform: "translateY(0)" }
            ],
            { duration: 800, delay: n * STAGGER, easing: "cubic-bezier(0.22, 0.7, 0.2, 1)", fill: "backwards" }
          );
        }
      });

      var start = performance.now();

      function frame(now) {
        var running = false;
        list.forEach(function (node, n) {
          var target = Number(node.getAttribute("data-count"));
          var t = (now - start - n * STAGGER) / DURATION;
          if (t <= 0) {
            running = true;
            return;
          }
          if (t >= 1) {
            paint(node, target);
            return;
          }
          running = true;
          paint(node, Math.round(target * easeOutQuart(t)));
        });
        if (running) window.requestAnimationFrame(frame);
        else showFinal();
      }
      window.requestAnimationFrame(frame);
    }

    var observer = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            observer.disconnect();
            play();
            return;
          }
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(board);
  }

  // Text stored with every character shifted by -2 (spaces kept). When it is
  // displayed, each character is shifted by +2 to restore the readable text.
  function startDecode() {
    var nodes = document.querySelectorAll("[data-decode]");
    Array.prototype.forEach.call(nodes, function (node) {
      var coded = node.getAttribute("data-decode") || "";
      var out = "";
      for (var i = 0; i < coded.length; i++) {
        var ch = coded.charAt(i);
        out += ch === " " ? ch : String.fromCharCode(coded.charCodeAt(i) + 2);
      }
      node.textContent = out;
    });
  }

  startDecode();
  startCounters();
  startFilm();
  startReviews();
  startReviews({
    root: "[data-logs]",
    viewport: ".log-viewport",
    frame: ".log-frame",
    slide: "[data-log]",
    dot: "[data-log-dot]",
    dotAttr: "data-log-dot",
    tab: "[data-log-tab]",
    tabAttr: "data-log-tab",
    auto: false
  });
  startOffers();
  startJoin();
  startRoles();
  startApply();
  showPage(pathFromLocation(), true);
})();
