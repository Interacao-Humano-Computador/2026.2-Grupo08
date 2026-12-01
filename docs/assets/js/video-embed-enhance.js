(function () {
  "use strict";

  var titleCache = {};
  var titlePending = {};

  function parseStartSeconds(raw) {
    if (!raw) return 0;
    var s = String(raw).trim();
    if (/^\d+$/.test(s)) return parseInt(s, 10);
    if (/^\d+s$/i.test(s)) return parseInt(s.slice(0, -1), 10);
    var m = s.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/i);
    if (!m) return 0;
    var hrs = m[1] ? parseInt(m[1], 10) : 0;
    var mins = m[2] ? parseInt(m[2], 10) : 0;
    var secs = m[3] ? parseInt(m[3], 10) : 0;
    return hrs * 3600 + mins * 60 + secs;
  }

  function formatTimestamp(sec) {
    var total = Math.max(0, Math.floor(sec || 0));
    var hrs = Math.floor(total / 3600);
    var mins = Math.floor((total % 3600) / 60);
    var secs = total % 60;
    var mm = mins < 10 ? "0" + mins : String(mins);
    var ss = secs < 10 ? "0" + secs : String(secs);
    if (hrs > 0) {
      return hrs + ":" + mm + ":" + ss;
    }
    return mm + ":" + ss;
  }

  function formatTitleWithTimestamp(title, startSeconds) {
    var base = cleanLabel(title) || "Vídeo do YouTube";
    if (startSeconds > 0) {
      var ts = formatTimestamp(startSeconds);
      if (base.indexOf(ts) === -1) {
        return base + " (aos " + ts + ")";
      }
    }
    return base;
  }

  function parseYouTubeUrl(href) {
    if (!href) return null;
    var url;
    try {
      url = new URL(href, window.location.href);
    } catch (e) {
      return null;
    }

    var host = url.hostname.toLowerCase().replace(/^www\./, "");
    var id = null;

    if (host === "youtu.be") {
      id = url.pathname.replace(/^\/+/, "").split("/")[0];
    } else if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      var parts = url.pathname.replace(/^\/+/, "").split("/");
      if (url.pathname === "/watch") {
        id = url.searchParams.get("v");
      } else if (parts[0] === "embed" || parts[0] === "live" || parts[0] === "shorts") {
        id = parts[1];
      }
    }

    if (!id || !/^[A-Za-z0-9_-]{6,20}$/.test(id)) return null;

    var startRaw = url.searchParams.get("start") || url.searchParams.get("t");
    if (!startRaw && url.hash) {
      var hm = url.hash.match(/t=([0-9hms]+)/i);
      if (hm) startRaw = hm[1];
    }
    var startSeconds = parseStartSeconds(startRaw);
    var baseEmbed = "https://www.youtube-nocookie.com/embed/" + id;
    var embedUrl = startSeconds > 0 ? baseEmbed + "?start=" + startSeconds : baseEmbed;
    var watchUrl =
      "https://youtu.be/" + id + (startSeconds > 0 ? "?t=" + startSeconds : "");

    return {
      id: id,
      startSeconds: startSeconds,
      embedUrl: embedUrl,
      watchUrl: watchUrl,
      key: id + "@" + startSeconds,
    };
  }

  function cleanLabel(text) {
    return (text || "")
      .replace(/↗/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function stripParentheticalUrls(text) {
    return (text || "")
      .replace(/\(\s*https?:\/\/[^)]+\)/gi, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function stripNextSiblingUrl(a) {
    var sib = a && a.nextSibling;
    if (!sib || sib.nodeType !== 3) return;
    var val = sib.nodeValue || "";
    if (/^\s*\(\s*https?:\/\/[^)]+\)/i.test(val)) {
      var updated = val.replace(/^\s*\(\s*https?:\/\/[^)]+\)\s*/i, "");
      if (!updated.trim()) {
        sib.parentNode.removeChild(sib);
      } else {
        sib.nodeValue = " " + updated.replace(/^\s+/, "");
      }
    }
  }

  function normalizeForGenericCheck(text) {
    return stripParentheticalUrls(cleanLabel(text))
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[:\-–—.,;!?()\[\]▶🎬]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  var GENERIC_LABELS = {
    "": true,
    "assistir no youtube": true,
    "youtube": true,
    "assistir": true,
    "assistir ao video": true,
    "video": true,
    "video incorporado": true,
    "video do youtube": true,
    "link": true,
    "link do video": true,
    "gravacao": true,
    "player": true,
    "ver no youtube": true,
    "abrir no youtube": true,
    "reproducao incorporada youtube": true,
  };

  function isGenericLabel(text) {
    var cleaned = stripParentheticalUrls(cleanLabel(text));
    if (!cleaned) return true;
    if (/^https?:\/\//i.test(cleaned)) return true;
    if (/^(?:www\.)?(?:youtube\.com|youtu\.be)\b/i.test(cleaned)) return true;
    var norm = normalizeForGenericCheck(cleaned);
    return Boolean(GENERIC_LABELS[norm]);
  }

  function getContextHeading(el) {
    var cur = el;
    while (cur && cur !== document.body) {
      var prev = cur.previousElementSibling;
      while (prev) {
        if (/^H[2-6]$/.test(prev.tagName)) {
          return cleanLabel(prev.textContent);
        }
        prev = prev.previousElementSibling;
      }
      cur = cur.parentElement;
    }
    return "";
  }

  function getBlockEmphasisText(block, excludeEl) {
    if (!block) return "";
    var nodes = block.querySelectorAll("strong, b");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      if (excludeEl && (node.contains(excludeEl) || excludeEl.contains(node))) {
        continue;
      }
      var txt = stripParentheticalUrls(cleanLabel(node.textContent));
      if (txt && !isGenericLabel(txt)) {
        return txt;
      }
    }
    return "";
  }

  function resolveFallbackTitle(candidates, startSeconds) {
    for (var i = 0; i < candidates.length; i++) {
      var candidate = stripParentheticalUrls(cleanLabel(candidates[i]));
      if (candidate && !isGenericLabel(candidate)) {
        return formatTitleWithTimestamp(candidate, startSeconds);
      }
    }
    return formatTitleWithTimestamp("Vídeo do YouTube", startSeconds);
  }

  function fetchVideoTitle(videoId) {
    if (!videoId || typeof fetch !== "function") {
      return Promise.resolve(null);
    }
    if (Object.prototype.hasOwnProperty.call(titleCache, videoId)) {
      return Promise.resolve(titleCache[videoId]);
    }
    if (titlePending[videoId]) {
      return titlePending[videoId];
    }

    var oembedUrl =
      "https://www.youtube.com/oembed?url=" +
      encodeURIComponent("https://www.youtube.com/watch?v=" + videoId) +
      "&format=json";

    titlePending[videoId] = fetch(oembedUrl)
      .then(function (res) {
        if (!res || !res.ok) return null;
        return res.json();
      })
      .then(function (data) {
        var realTitle = data && data.title ? cleanLabel(data.title) : null;
        titleCache[videoId] = realTitle;
        delete titlePending[videoId];
        return realTitle;
      })
      .catch(function () {
        titleCache[videoId] = null;
        delete titlePending[videoId];
        return null;
      });

    return titlePending[videoId];
  }

  function shouldReplaceBlockForLink(block, a) {
    if (!block || block === a) return false;
    var clone = block.cloneNode(true);
    var clonedLinks = clone.querySelectorAll("a[href]");
    var targetHref = a.getAttribute("href");
    var removedTarget = false;

    for (var i = 0; i < clonedLinks.length; i++) {
      if (!removedTarget && clonedLinks[i].getAttribute("href") === targetHref) {
        clonedLinks[i].parentNode.removeChild(clonedLinks[i]);
        removedTarget = true;
      }
    }

    if (clone.querySelectorAll("a[href], iframe, img, video").length > 0) {
      return false;
    }

    var remaining = stripParentheticalUrls(cleanLabel(clone.textContent));
    return isGenericLabel(remaining);
  }

  function buildVideoCardDetails(opts) {
    var currentTitle = opts.title || "Vídeo do YouTube";
    var initialTitle = currentTitle;

    var details = document.createElement("details");
    details.className = "video-card-details dp-video-auto";
    if (opts.key) details.dataset.dpVideoKey = opts.key;

    var summary = document.createElement("summary");
    summary.className = "video-card-summary";

    var titleWrap = document.createElement("div");
    titleWrap.className = "video-card-title";

    var icon = document.createElement("span");
    icon.style.fontSize = "1.2rem";
    icon.textContent = "🎬";

    var titleSpan = document.createElement("span");
    var strong = document.createElement("strong");
    strong.textContent = currentTitle;
    titleSpan.appendChild(strong);

    titleWrap.appendChild(icon);
    titleWrap.appendChild(titleSpan);

    var toggle = document.createElement("span");
    toggle.className = "video-card-toggle";
    toggle.textContent = "Assistir ao Vídeo";

    summary.appendChild(titleWrap);
    summary.appendChild(toggle);

    var body = document.createElement("div");
    body.className = "video-card-body";

    var frame = document.createElement("div");
    frame.className = "video-card-frame";

    var footer = document.createElement("div");
    footer.className = "video-card-footer";

    var caption = document.createElement("span");
    caption.className = "video-card-caption";
    caption.textContent = opts.caption || currentTitle || "Reprodução incorporada (YouTube).";

    var extBtn = document.createElement("a");
    extBtn.href = opts.watchUrl;
    extBtn.target = "_blank";
    extBtn.rel = "noopener noreferrer";
    extBtn.className = "video-card-btn";
    extBtn.innerHTML = "<span>Assistir no YouTube</span> ↗";

    footer.appendChild(caption);
    footer.appendChild(extBtn);

    body.appendChild(frame);
    body.appendChild(footer);

    details.appendChild(summary);
    details.appendChild(body);

    details.addEventListener("toggle", function () {
      if (details.open && !frame.querySelector("iframe")) {
        var iframe = document.createElement("iframe");
        iframe.src = opts.embedUrl;
        iframe.title = currentTitle;
        iframe.loading = "lazy";
        iframe.setAttribute(
          "allow",
          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        );
        iframe.setAttribute("allowfullscreen", "");
        frame.appendChild(iframe);
      }
    });

    if (opts.videoId) {
      fetchVideoTitle(opts.videoId).then(function (realTitle) {
        if (!realTitle) return;
        var resolvedTitle = formatTitleWithTimestamp(realTitle, opts.startSeconds);
        currentTitle = resolvedTitle;
        strong.textContent = resolvedTitle;

        if (
          !opts.hasCustomCaption ||
          isGenericLabel(caption.textContent) ||
          caption.textContent === initialTitle
        ) {
          caption.textContent = resolvedTitle;
        }

        var existingIframe = frame.querySelector("iframe");
        if (existingIframe && (isGenericLabel(existingIframe.title) || existingIframe.title === initialTitle)) {
          existingIframe.title = resolvedTitle;
        }
      });
    }

    return details;
  }

  var modalEls = null;

  function ensureModal() {
    if (modalEls) return modalEls;

    var currentKey = null;

    var modal = document.createElement("div");
    modal.className = "dp-video-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-hidden", "true");

    var backdrop = document.createElement("div");
    backdrop.className = "dp-video-modal__backdrop";

    var dialog = document.createElement("div");
    dialog.className = "dp-video-modal__dialog";

    var header = document.createElement("div");
    header.className = "dp-video-modal__header";

    var titleEl = document.createElement("div");
    titleEl.className = "dp-video-modal__title";

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "dp-video-modal__close";
    closeBtn.setAttribute("aria-label", "Fechar player de vídeo");
    closeBtn.textContent = "×";

    header.appendChild(titleEl);
    header.appendChild(closeBtn);

    var body = document.createElement("div");
    body.className = "video-card-body";

    var frame = document.createElement("div");
    frame.className = "video-card-frame";

    var iframe = document.createElement("iframe");
    iframe.setAttribute(
      "allow",
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    );
    iframe.setAttribute("allowfullscreen", "");
    frame.appendChild(iframe);

    var footer = document.createElement("div");
    footer.className = "video-card-footer";

    var captionEl = document.createElement("span");
    captionEl.className = "video-card-caption";

    var extBtn = document.createElement("a");
    extBtn.target = "_blank";
    extBtn.rel = "noopener noreferrer";
    extBtn.className = "video-card-btn";
    extBtn.innerHTML = "<span>Assistir no YouTube</span> ↗";

    footer.appendChild(captionEl);
    footer.appendChild(extBtn);

    body.appendChild(frame);
    body.appendChild(footer);

    dialog.appendChild(header);
    dialog.appendChild(body);

    modal.appendChild(backdrop);
    modal.appendChild(dialog);
    document.body.appendChild(modal);

    function closeModal() {
      currentKey = null;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      iframe.removeAttribute("src");
    }

    backdrop.addEventListener("click", closeModal);
    closeBtn.addEventListener("click", closeModal);
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });

    modalEls = {
      modal: modal,
      titleEl: titleEl,
      captionEl: captionEl,
      iframe: iframe,
      extBtn: extBtn,
      closeBtn: closeBtn,
      isOpenFor: function (key) {
        return Boolean(key && currentKey === key && modal.classList.contains("is-open"));
      },
      updateTitle: function (newTitle, newCaption) {
        if (!modal.classList.contains("is-open")) return;
        titleEl.textContent = newTitle || "Player de Vídeo";
        iframe.title = newTitle || "Player de Vídeo";
        if (newCaption) {
          captionEl.textContent = newCaption;
        }
      },
      open: function (opts) {
        var sep = opts.embedUrl.indexOf("?") >= 0 ? "&" : "?";
        currentKey = opts.key || null;
        titleEl.textContent = opts.title || "Player de Vídeo";
        captionEl.textContent = opts.caption || opts.title || "Reprodução incorporada (YouTube).";
        extBtn.href = opts.watchUrl;
        iframe.title = opts.title || "Player de Vídeo";
        iframe.src = opts.embedUrl + sep + "autoplay=1";
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        closeBtn.focus();
      },
    };
    return modalEls;
  }

  function hasMatchingDetailsAfter(el, key) {
    var probe = el.nextElementSibling;
    while (probe && probe.matches("details.video-card-details")) {
      if (probe.dataset.dpVideoKey === key) return true;
      probe = probe.nextElementSibling;
    }
    return false;
  }

  function enhanceArticle() {
    var article = document.querySelector(".md-content article");
    if (!article) return;

    // Pass 1: Wrap bare YouTube iframes / .video-card-container blocks in collapsible .video-card-details
    var iframes = Array.prototype.slice.call(
      article.querySelectorAll(
        'iframe[src*="youtube.com/embed"], iframe[src*="youtube-nocookie.com/embed"]'
      )
    );
    iframes.forEach(function (iframe) {
      if (iframe.closest("details.video-card-details") || iframe.closest(".dp-video-modal")) {
        return;
      }
      var parsed = parseYouTubeUrl(iframe.getAttribute("src"));
      if (!parsed) return;

      var container = iframe.closest(".video-card-container");
      var heading = getContextHeading(iframe);
      var containerTitle = "";
      var caption = "";

      if (container) {
        var capEl = container.querySelector(".video-card-caption");
        var headTitle = container.querySelector(".video-card-title");
        if (headTitle) containerTitle = stripParentheticalUrls(cleanLabel(headTitle.textContent));
        if (capEl) caption = stripParentheticalUrls(cleanLabel(capEl.textContent));
      }

      var blockEmphasis = getBlockEmphasisText(container || iframe.parentElement, null);
      var fallbackTitle = resolveFallbackTitle(
        [containerTitle, iframe.getAttribute("title"), blockEmphasis, heading],
        parsed.startSeconds
      );
      var hasCustomCaption = Boolean(caption && !isGenericLabel(caption));

      var card = buildVideoCardDetails({
        videoId: parsed.id,
        startSeconds: parsed.startSeconds,
        title: fallbackTitle,
        caption: hasCustomCaption ? caption : fallbackTitle,
        hasCustomCaption: hasCustomCaption,
        embedUrl: parsed.embedUrl,
        watchUrl: parsed.watchUrl,
        key: parsed.key,
      });

      var target = container || iframe.parentElement;
      if (
        !container &&
        target &&
        target.tagName === "DIV" &&
        target.querySelectorAll("*").length === 1
      ) {
        target.parentNode.replaceChild(card, target);
      } else if (container) {
        container.parentNode.replaceChild(card, container);
      } else {
        iframe.parentNode.replaceChild(card, iframe);
      }
    });

    // Pass 2: Enhance YouTube <a> links
    var links = Array.prototype.slice.call(article.querySelectorAll("a[href]"));
    links.forEach(function (a) {
      if (a.dataset.dpVideoEnhanced === "1") return;
      if (
        a.closest("details.video-card-details") ||
        a.closest(".dp-video-modal") ||
        a.classList.contains("video-card-btn")
      ) {
        return;
      }

      var parsed = parseYouTubeUrl(a.getAttribute("href"));
      if (!parsed) return;

      a.dataset.dpVideoEnhanced = "1";
      stripNextSiblingUrl(a);

      var rawLinkText = cleanLabel(a.textContent);
      var cleanedLinkText = stripParentheticalUrls(rawLinkText);
      var linkIsGeneric = isGenericLabel(rawLinkText);
      var heading = getContextHeading(a);
      var tableCell = a.closest("td, th");
      var block = a.closest("p, li, blockquote") || tableCell || a;
      var blockEmphasis = getBlockEmphasisText(block, a);

      var fallbackTitle = resolveFallbackTitle(
        [linkIsGeneric ? "" : cleanedLinkText, blockEmphasis, heading],
        parsed.startSeconds
      );
      var fallbackCaption =
        heading && !isGenericLabel(heading) && heading !== fallbackTitle
          ? heading + " — " + fallbackTitle
          : fallbackTitle;

      if (a.closest("table")) {
        var modalState = {
          key: parsed.key,
          title: fallbackTitle,
          caption: fallbackCaption,
          embedUrl: parsed.embedUrl,
          watchUrl: parsed.watchUrl,
        };

        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dp-video-inline-btn";
        btn.title = "Abrir player incorporado";
        btn.textContent = "▶ Player";
        btn.addEventListener("click", function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          ensureModal().open(modalState);
        });

        if (linkIsGeneric) {
          a.parentNode.replaceChild(btn, a);
        } else {
          if (cleanedLinkText && cleanedLinkText !== rawLinkText) {
            a.textContent = cleanedLinkText;
          }
          a.insertAdjacentElement("afterend", btn);
        }

        fetchVideoTitle(parsed.id).then(function (realTitle) {
          if (!realTitle) return;
          var resolvedTitle = formatTitleWithTimestamp(realTitle, parsed.startSeconds);
          modalState.title = resolvedTitle;
          modalState.caption = resolvedTitle;
          if (modalEls && modalEls.isOpenFor(parsed.key)) {
            modalEls.updateTitle(resolvedTitle, resolvedTitle);
          }
        });
        return;
      }

      var proseBlock = a.closest("p, li, blockquote");
      var duplicateAfter = proseBlock ? hasMatchingDetailsAfter(proseBlock, parsed.key) : hasMatchingDetailsAfter(a, parsed.key);
      var replaceWholeBlock = proseBlock ? shouldReplaceBlockForLink(proseBlock, a) : linkIsGeneric;

      if (replaceWholeBlock) {
        if (duplicateAfter) {
          var targetToRemove = proseBlock || a;
          targetToRemove.parentNode.removeChild(targetToRemove);
          return;
        }
        var replacementCard = buildVideoCardDetails({
          videoId: parsed.id,
          startSeconds: parsed.startSeconds,
          title: fallbackTitle,
          caption: fallbackCaption,
          hasCustomCaption: false,
          embedUrl: parsed.embedUrl,
          watchUrl: parsed.watchUrl,
          key: parsed.key,
        });
        var targetToReplace = proseBlock || a;
        targetToReplace.parentNode.replaceChild(replacementCard, targetToReplace);
        return;
      }

      if (cleanedLinkText && cleanedLinkText !== rawLinkText) {
        a.textContent = cleanedLinkText;
      }

      if (duplicateAfter) return;

      var card = buildVideoCardDetails({
        videoId: parsed.id,
        startSeconds: parsed.startSeconds,
        title: fallbackTitle,
        caption: fallbackCaption,
        hasCustomCaption: false,
        embedUrl: parsed.embedUrl,
        watchUrl: parsed.watchUrl,
        key: parsed.key,
      });
      (proseBlock || a).insertAdjacentElement("afterend", card);
    });
  }

  if (typeof document$ !== "undefined" && document$.subscribe) {
    document$.subscribe(enhanceArticle);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", enhanceArticle);
  } else {
    enhanceArticle();
  }
})();
