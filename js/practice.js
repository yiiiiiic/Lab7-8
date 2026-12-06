// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Example of using it (you can delete this line):
show("Warm-up page is working");

// Task 1: Variables
const name = "Lucy";
const city = "Shanghai";
let visits = 0;

visits += 1;
show(`Hello, ${name} from ${city}. Visits: ${visits}.`);

// Task 2: Function and if (ticketLabel)


// Task 3: Array of places


// Task 4: Array of objects


// Task 5: Function with a loop (totalPrice)
