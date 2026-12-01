(function () {
  function toggleDetails(btn) {
    var body = btn.nextElementSibling;
    if (!body || !body.classList.contains("dp-crit-body")) return;
    var isOpen = body.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    if (btn.textContent.startsWith("▸")) {
      btn.textContent = "▾" + btn.textContent.slice(1);
    } else if (btn.textContent.startsWith("▾")) {
      btn.textContent = "▸" + btn.textContent.slice(1);
    }
  }

  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest(".dp-crit-toggle");
    if (btn) toggleDetails(btn);
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "Enter" && ev.key !== " ") return;
    var btn = ev.target.closest(".dp-crit-toggle");
    if (btn) {
      ev.preventDefault();
      toggleDetails(btn);
    }
  });
})();
