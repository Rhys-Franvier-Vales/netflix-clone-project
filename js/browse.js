/* ==========================================================================
   browse.js — logic specific to browse.html
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  requireAuth();
  initNavbar();
  initModal();

  const params = new URLSearchParams(window.location.search);
  const searchQuery = params.get("search");

  if (searchQuery) {
    renderSearchView(searchQuery);
  } else {
    renderBrowseView();
  }
});

function renderBrowseView() {
  document.getElementById("searchView").style.display = "none";
  document.getElementById("browseView").style.display = "block";

  // Hero: feature a rotating "flagship" title
  const featured = MOVIES.batman[2]; // The Batman
  document.getElementById("heroTitle").textContent = featured.title;
  document.getElementById("heroDesc").textContent = featured.desc;
  document.getElementById("heroYear").textContent = featured.year;
  document.getElementById("heroRating").textContent = featured.rating;
  document.querySelector(".browse-hero").style.backgroundImage =
    `linear-gradient(180deg, rgba(0,0,0,0.25) 0%, transparent 30%, rgba(20,20,20,0.5) 75%, #141414 100%), url('${featured.poster}')`;
  document.querySelector(".browse-hero").style.backgroundSize = "cover";
  document.querySelector(".browse-hero").style.backgroundPosition = "center";

  document.getElementById("heroPlayBtn").addEventListener("click", () => openMovieModal(featured.id));
  document.getElementById("heroInfoBtn").addEventListener("click", () => openMovieModal(featured.id));

  const rowsWrap = document.getElementById("rowsWrap");
  rowsWrap.innerHTML = "";

  CATEGORY_ORDER.forEach((cat) => {
    const section = document.createElement("section");
    section.className = "row-section";
    section.innerHTML = `
      <h2>${cat.label}</h2>
      <div class="row-track" id="row-${cat.key}"></div>
    `;
    rowsWrap.appendChild(section);
    renderRow(section.querySelector(".row-track"), MOVIES[cat.key]);
    attachCardEvents(section.querySelector(".row-track"));
  });
}

function renderSearchView(query) {
  document.getElementById("browseView").style.display = "none";
  const searchView = document.getElementById("searchView");
  searchView.style.display = "block";

  const searchInputNav = document.getElementById("navSearchInput");
  if (searchInputNav) {
    searchInputNav.value = query;
    document.getElementById("navSearch").classList.add("open");
  }

  const q = query.trim().toLowerCase();
  const results = ALL_MOVIES.filter((m) => m.title.toLowerCase().includes(q));

  const heading = document.getElementById("searchHeading");
  const grid = document.getElementById("searchGrid");
  const empty = document.getElementById("searchEmpty");

  heading.textContent = `Results for "${query}"`;

  if (results.length === 0) {
    grid.innerHTML = "";
    empty.style.display = "block";
  } else {
    empty.style.display = "none";
    grid.innerHTML = results.map(cardHTML).join("");
    attachCardEvents(grid);
  }
}
