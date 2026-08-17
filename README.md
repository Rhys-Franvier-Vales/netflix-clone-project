# Netflix Clone — MCA Coursework Project

A front-end clone of the Netflix web app built with plain **HTML, CSS and JavaScript**
(no frameworks, no build step). All "backend" behaviour — accounts, sessions,
password reset, My List — is simulated using the browser's `localStorage`, so
it works fully offline.

## Pages

| Page | File | What it does |
|---|---|---|
| Landing | `index.html` | Marketing homepage with hero, feature sections, FAQ accordion |
| Sign Up | `signup.html` | Create an account (name, email, password + confirm) with validation |
| Sign In | `signin.html` | Log in with email + password, "remember me", link to reset |
| Forgot Password | `forgot-password.html` | 2-step simulated reset: request code → enter code + new password |
| Browse | `browse.html` | Logged-in home: hero banner + movie rows (Trending, Ryan Gosling, Marvel, Batman & DC, Popular), search |
| My List | `mylist.html` | Shows only the titles the signed-in user has saved |
| Profile | `profile.html` | Edit name, change avatar color, change password, view plan, sign out |

## How to run

No install needed — it's static HTML/CSS/JS.

1. Unzip the project.
2. Open `index.html` directly in a browser, **or** (recommended, avoids some
   browser file:// quirks) serve it locally:
   ```bash
   cd netflix-clone
   python3 -m http.server 8000
   ```
   then visit `http://localhost:8000`.
3. Click **Sign In** → **Sign up now** to create a demo account.
4. After signing up you'll be redirected to Sign In — log in with the same
   email/password to reach the Browse page.

## Try the password reset flow

1. From Sign In, click **Forgot password?**
2. Enter the email you signed up with.
3. The app "sends" a 6-digit code — since there's no real email server, the
   code is simply displayed on screen (clearly labelled as a simulation).
4. Enter the code + a new password to complete the reset, then sign in again.

## Features implemented

- Responsive layout (desktop, tablet, mobile) using CSS Grid/Flexbox + media queries
- Sign up / sign in with client-side validation and error messages
- Simulated forgot-password / reset-password flow with a 2-step UI
- Change password & edit profile (name, avatar color) from the Profile page
- Search bar that filters the full movie catalogue by title
- Movie rows for **Ryan Gosling movies**, **Marvel**, **Batman & DC**, plus
  Trending Now and Popular on Netflix
- Add / remove titles from **My List**, persisted per account
- Movie detail modal (poster, year, rating, description, My List toggle)
- Toast notifications, hover-to-preview cards, animated FAQ accordion

## Notes for your submission / viva

- **This is a front-end-only demo.** Passwords are stored in plain text in
  `localStorage` purely so the flows are demonstrable without a server —
  never do this in a real product (use a backend with hashed passwords,
  e.g. bcrypt, and real email delivery for resets).
- Movie posters are generated placeholder images (dark card + movie title)
  rather than hot-linked copyrighted poster art, so they always load
  reliably and avoid copyright issues. Swap any `poster:` URL in
  `js/movies.js` for a real image path if you want actual poster artwork —
  just drop image files into `assets/` and point to them there.
- Data resets if you clear your browser's site data / localStorage, or if
  you open the site in a different browser or incognito window.

## File structure

```
netflix-clone/
├── index.html
├── signin.html
├── signup.html
├── forgot-password.html
├── browse.html
├── mylist.html
├── profile.html
├── css/
│   └── style.css
├── js/
│   ├── auth.js       # sign up / sign in / reset / session / My List logic
│   ├── movies.js      # movie catalogue data
│   ├── app.js         # shared navbar, cards, modal, toast helpers
│   └── browse.js       # browse-page-specific rendering & search
├── assets/             # empty — drop real images here if you swap posters
└── README.md
```
