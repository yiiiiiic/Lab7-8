// Lab 7 &8: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.
// I used ChatGPT to translate the assignment, provide JavaScript examples, and help debug my code.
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
// Format the price shown on each card.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  }

  if (price < 5) {
    return "Under $5";
  }

  return `$${price}`;
}

// Build one menu card from an item.
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card h-100">
        <div class="card-body">
          <h2 class="h5">${item.title}</h2>
          <p>${item.category}</p>
          <p>${priceLabel(item.price)}</p>
          <button type="button" class="save-btn" data-id="${item.id}" aria-pressed="false">
            Save
          </button>
        </div>
      </article>
    </div>
  `;
}

const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");

savedCount.parentElement.setAttribute("role", "status");
tourList.innerHTML = items.map(cardHTML).join("");

// Handle all Save buttons with one listener on the list.
tourList.addEventListener("click", (event) => {
  const button = event.target.closest(".save-btn");

  if (!button) {
    return;
  }

  const isSaved = button.classList.toggle("is-saved");
  button.textContent = isSaved ? "Saved" : "Save";
  button.setAttribute("aria-pressed", String(isSaved));
  savedCount.textContent = tourList.querySelectorAll(".save-btn.is-saved").length;
});
