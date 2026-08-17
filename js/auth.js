/* ==========================================================================
   auth.js
   Very simple client-side "auth" system for a college demo project.
   Everything is stored in localStorage — there is no real backend, no
   password hashing, and no real email delivery. NEVER use this pattern in
   a real product; it exists purely to make the sign up / sign in / reset
   password flows demonstrable for the assignment.
   ========================================================================== */

const DB_KEY = "nfclone_users";
const SESSION_KEY = "nfclone_session";
const RESET_KEY = "nfclone_reset_requests";

/* ---------- low level storage helpers ---------- */

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(DB_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(DB_KEY, JSON.stringify(users));
}

function findUser(email) {
  email = (email || "").trim().toLowerCase();
  return getUsers().find((u) => u.email === email);
}

/* ---------- session ---------- */

function setSession(email) {
  localStorage.setItem(SESSION_KEY, email.trim().toLowerCase());
}

function getSession() {
  return localStorage.getItem(SESSION_KEY);
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function currentUser() {
  const email = getSession();
  if (!email) return null;
  return findUser(email) || null;
}

/* Redirect helpers used at the top of protected / auth-only pages */
function requireAuth() {
  if (!getSession() || !currentUser()) {
    window.location.href = "signin.html";
  }
}

function redirectIfLoggedIn() {
  if (getSession() && currentUser()) {
    window.location.href = "browse.html";
  }
}

/* ---------- sign up ---------- */

function registerUser({ name, email, password }) {
  email = (email || "").trim().toLowerCase();
  const users = getUsers();

  if (users.some((u) => u.email === email)) {
    return { ok: false, error: "An account with this email already exists." };
  }

  const user = {
    name: (name || email.split("@")[0]).trim(),
    email,
    password, // plaintext on purpose — demo project only, see file header
    avatarColor: randomAvatarColor(),
    avatarInitial: (name || email)[0].toUpperCase(),
    plan: "Premium",
    myList: [],
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  saveUsers(users);
  return { ok: true, user };
}

function randomAvatarColor() {
  const palette = ["#e50914", "#0071eb", "#2e7d32", "#ff8c00", "#8a2be2", "#00897b"];
  return palette[Math.floor(Math.random() * palette.length)];
}

/* ---------- sign in ---------- */

function loginUser({ email, password }) {
  const user = findUser(email);
  if (!user) {
    return { ok: false, error: "This email address is not registered. Please sign up first." };
  }
  if (user.password !== password) {
    return { ok: false, error: "Incorrect password. Please try again." };
  }
  setSession(user.email);
  return { ok: true, user };
}

function logoutUser() {
  clearSession();
  window.location.href = "index.html";
}

/* ---------- password reset (simulated — no real email is sent) ---------- */

function getResetRequests() {
  try {
    return JSON.parse(localStorage.getItem(RESET_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function saveResetRequests(reqs) {
  localStorage.setItem(RESET_KEY, JSON.stringify(reqs));
}

/* Step 1: user enters their email. We generate a 6-digit code.
   In a real app this code would be emailed; here we simply display it
   on screen (clearly labelled as a simulation) so the flow is testable. */
function requestPasswordReset(email) {
  email = (email || "").trim().toLowerCase();
  const user = findUser(email);
  if (!user) {
    return { ok: false, error: "No account found with that email address." };
  }
  const code = String(Math.floor(100000 + Math.random() * 900000));
  const reqs = getResetRequests();
  reqs[email] = { code, expires: Date.now() + 10 * 60 * 1000 };
  saveResetRequests(reqs);
  return { ok: true, code };
}

/* Step 2: user enters code + new password */
function confirmPasswordReset({ email, code, newPassword }) {
  email = (email || "").trim().toLowerCase();
  const reqs = getResetRequests();
  const entry = reqs[email];

  if (!entry) {
    return { ok: false, error: "Please request a reset code first." };
  }
  if (Date.now() > entry.expires) {
    return { ok: false, error: "This code has expired. Please request a new one." };
  }
  if (entry.code !== String(code).trim()) {
    return { ok: false, error: "Incorrect code. Please check and try again." };
  }

  const users = getUsers();
  const user = users.find((u) => u.email === email);
  if (!user) {
    return { ok: false, error: "No account found with that email address." };
  }

  user.password = newPassword;
  saveUsers(users);
  delete reqs[email];
  saveResetRequests(reqs);
  return { ok: true };
}

/* ---------- update profile ---------- */

function updateCurrentUser(patch) {
  const users = getUsers();
  const email = getSession();
  const idx = users.findIndex((u) => u.email === email);
  if (idx === -1) return { ok: false, error: "Not signed in." };
  users[idx] = { ...users[idx], ...patch };
  saveUsers(users);
  return { ok: true, user: users[idx] };
}

function changePassword({ currentPassword, newPassword }) {
  const user = currentUser();
  if (!user) return { ok: false, error: "Not signed in." };
  if (user.password !== currentPassword) {
    return { ok: false, error: "Current password is incorrect." };
  }
  return updateCurrentUser({ password: newPassword });
}

/* ---------- My List ---------- */

function toggleMyList(movieId) {
  const user = currentUser();
  if (!user) return { ok: false };
  const list = new Set(user.myList || []);
  const added = !list.has(movieId);
  if (added) list.add(movieId);
  else list.delete(movieId);
  updateCurrentUser({ myList: Array.from(list) });
  return { ok: true, added };
}

function isInMyList(movieId) {
  const user = currentUser();
  if (!user) return false;
  return (user.myList || []).includes(movieId);
}
