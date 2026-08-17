/* ==========================================================================
   app.js
   Shared utilities used across the "logged in" app pages
   (browse, my list, profile): navbar behaviour, toast, modal, profile menu.
   ========================================================================== */

function showToast(message, type) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.className = "toast" + (type === "error" ? " error" : "");
  requestAnimationFrame(() => toast.classList.add("show"));
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function initNavbar() {
  const nav = document.getElementById("appNavbar");
  if (!nav) return;

  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 10);
  });

  // Search toggle
  const searchWrap = document.getElementById("navSearch");
  const searchBtn = document.getElementById("navSearchBtn");
  const searchInput = document.getElementById("navSearchInput");
  if (searchBtn && searchWrap && searchInput) {
    searchBtn.addEventListener("click", () => {
      searchWrap.classList.toggle("open");
      if (searchWrap.classList.contains("open")) {
        searchInput.focus();
      } else if (searchInput.value.trim()) {
        goToSearch(searchInput.value.trim());
      }
    });
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && searchInput.value.trim()) {
        goToSearch(searchInput.value.trim());
      }
    });
  }

  // Profile dropdown
  const profileMenu = document.getElementById("profileMenu");
  if (profileMenu) {
    const trigger = profileMenu.querySelector(".profile-trigger");
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      profileMenu.classList.toggle("open");
    });
    document.addEventListener("click", () => profileMenu.classList.remove("open"));

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) logoutBtn.addEventListener("click", logoutUser);
  }

  // Populate avatar + name if a user is signed in
  const user = typeof currentUser === "function" ? currentUser() : null;
  if (user) {
    document.querySelectorAll("[data-user-avatar]").forEach((el) => {
      el.style.background = user.avatarColor || "#e50914";
      el.textContent = user.avatarInitial || user.name[0].toUpperCase();
    });
    document.querySelectorAll("[data-user-name]").forEach((el) => {
      el.textContent = user.name;
    });
  }

  // Highlight active nav link based on current page
  const page = window.location.pathname.split("/").pop();
  document.querySelectorAll(".nav-links a").forEach((a) => {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });
}

function goToSearch(query) {
  window.location.href = "browse.html?search=" + encodeURIComponent(query);
}

/* ---------- Movie card + row rendering ---------- */

function cardHTML(movie) {
  const saved = typeof isInMyList === "function" && isInMyList(movie.id);
  return `
    <div class="card" data-movie-id="${movie.id}" tabindex="0" role="button" aria-label="${movie.title}, view details">
      <img src="${movie.poster}" alt="${movie.title} poster" loading="lazy">
      <div class="card-overlay">
        <div class="card-title">${movie.title}</div>
        <div class="card-controls">
          <button class="list-btn ${saved ? "active" : ""}" data-action="list" title="${saved ? "Remove from My List" : "Add to My List"}" aria-label="${saved ? "Remove from My List" : "Add to My List"}">${saved ? "&#10003;" : "+"}</button>
          <button data-action="info" title="More info" aria-label="More info">&#9432;</button>
        </div>
      </div>
    </div>`;
}

function renderRow(container, movies) {
  container.innerHTML = movies.map(cardHTML).join("");
}

function attachCardEvents(root) {
  root.querySelectorAll(".card").forEach((card) => {
    const id = card.dataset.movieId;

    card.addEventListener("click", (e) => {
      const actionBtn = e.target.closest("[data-action]");
      if (!actionBtn) {
        openMovieModal(id);
        return;
      }
      const action = actionBtn.dataset.action;
      if (action === "info") {
        openMovieModal(id);
      } else if (action === "list") {
        const res = toggleMyList(id);
        if (res.ok) {
          actionBtn.classList.toggle("active", res.added);
          actionBtn.innerHTML = res.added ? "&#10003;" : "+";
          actionBtn.title = res.added ? "Remove from My List" : "Add to My List";
          showToast(res.added ? "Added to My List" : "Removed from My List");
          if (document.body.dataset.page === "mylist" && !res.added) {
            card.remove();
            checkEmptyMyList();
          }
        }
      }
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter") openMovieModal(id);
    });
  });
}

function checkEmptyMyList() {
  const grid = document.getElementById("myListGrid");
  const empty = document.getElementById("myListEmpty");
  if (!grid || !empty) return;
  if (!grid.querySelector(".card")) {
    empty.style.display = "block";
  }
}

/* ---------- Movie detail modal ---------- */

function openMovieModal(id) {
  const movie = ALL_MOVIES.find((m) => m.id === id);
  if (!movie) return;

  const backdrop = document.getElementById("movieModal");
  if (!backdrop) return;

  const saved = isInMyList(movie.id);

  backdrop.querySelector(".modal-img-wrap img").src = movie.poster;
  backdrop.querySelector(".modal-img-wrap img").alt = movie.title + " poster";
  backdrop.querySelector(".modal-body h2").textContent = movie.title;
  backdrop.querySelector(".modal-year").textContent = movie.year;
  backdrop.querySelector(".modal-rating").textContent = movie.rating;
  backdrop.querySelector(".modal-desc").textContent = movie.desc;

  const listBtn = backdrop.querySelector(".modal-list-btn");
  listBtn.textContent = saved ? "&#10003; In My List".replace("&#10003;", "✓") : "+ My List";
  listBtn.onclick = () => {
    const res = toggleMyList(movie.id);
    listBtn.textContent = res.added ? "✓ In My List" : "+ My List";
    showToast(res.added ? "Added to My List" : "Removed from My List");
    // refresh underlying grid button too
    document.querySelectorAll(`.card[data-movie-id="${movie.id}"] .list-btn`).forEach((b) => {
      b.classList.toggle("active", res.added);
      b.innerHTML = res.added ? "&#10003;" : "+";
    });
  };

  backdrop.classList.add("open");
}

function closeMovieModal() {
  const backdrop = document.getElementById("movieModal");
  if (backdrop) backdrop.classList.remove("open");
}

function initModal() {
  const backdrop = document.getElementById("movieModal");
  if (!backdrop) return;
  backdrop.querySelector(".modal-close").addEventListener("click", closeMovieModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeMovieModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMovieModal();
  });
}
