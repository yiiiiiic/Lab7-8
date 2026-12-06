// Lab 7 &8: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe Menu";

// Show or hide the welcome note.
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

noteBtn.addEventListener("click", () => {
  const isHidden = note.classList.toggle("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", String(!isHidden));
});

// Switch between light and dark themes.
const themeBtn = document.querySelector("#themeBtn");
const page = document.documentElement;

themeBtn.addEventListener("click", () => {
  const isDark = page.getAttribute("data-bs-theme") !== "dark";
  page.setAttribute("data-bs-theme", isDark ? "dark" : "light");
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", String(isDark));
});
// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.

