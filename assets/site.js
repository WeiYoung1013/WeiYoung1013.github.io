(function () {
  const intro = document.getElementById("jh-portraits");
  if (intro) {
    const choices = intro.querySelectorAll("[data-mode]");
    const sections = intro.querySelectorAll("[data-view]");
    function updateView() {
      const mode = location.hash === "#off-duty" ? "play" : "lab";
      for (const choice of choices) {
        choice.setAttribute("aria-pressed", String(choice.dataset.mode === mode));
      }
      for (const section of sections) {
        section.hidden = section.dataset.view !== mode;
      }
    }

    for (const choice of choices) {
      choice.addEventListener("click", () => {
        const url = new URL(location.href);
        url.hash = choice.dataset.mode === "play" ? "off-duty" : "";
        if (url.href !== location.href) history.pushState(null, "", url);
        updateView();
      });
    }
    window.addEventListener("hashchange", updateView);
    window.addEventListener("popstate", updateView);
    updateView();
    intro.querySelector("nav").hidden = false;
  }

  const search = document.querySelector("[data-blog-search]");
  const filters = Array.from(document.querySelectorAll("[data-filter]"));
  const cards = Array.from(document.querySelectorAll("[data-post-card]"));
  const empty = document.querySelector("[data-empty-state]");
  let activeFilter = "all";

  function normalize(value) {
    return value.toLowerCase().trim();
  }

  function applyBlogFilters() {
    const query = normalize(search ? search.value : "");
    let visible = 0;

    cards.forEach((card) => {
      const category = card.getAttribute("data-category") || "";
      const haystack = normalize(card.textContent || "");
      const categoryMatches = activeFilter === "all" || category === activeFilter;
      const queryMatches = !query || haystack.includes(query);
      const show = categoryMatches && queryMatches;
      card.style.display = show ? "" : "none";
      if (show) visible += 1;
    });

    if (empty) {
      empty.classList.toggle("is-visible", visible === 0);
    }
  }

  if (search && cards.length) {
    search.addEventListener("input", applyBlogFilters);
    filters.forEach((button) => {
      button.addEventListener("click", () => {
        activeFilter = button.getAttribute("data-filter") || "all";
        filters.forEach((item) => item.classList.toggle("is-active", item === button));
        applyBlogFilters();
      });
    });
    applyBlogFilters();
  }
})();
