// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Example of using it (you can delete this line):
//show("Warm-up page is working");

// Task 1: Variables
const studentName = "Mocong";
const city = "Mississauga";
let visits = 0;

visits = visits + 1;
show(`Hello, ${studentName} from ${city}. Visits: ${visits}.`);

// Task 2: Function and if (ticketLabel)
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  }

  return "Senior";
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);


// Task 3: Array of places
const places = [
  "Mississauga",
  "Toronto",
  "Markham",
  "Oakville",
  "Brampton"
];

show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);

for (const place of places) {
  show(place);
}


// Task 4: Array of objects
const cafeItems = [
  { title: "Latte", category: "Drinks", price: 4},
  { title: "Cookie", category: "Snacks", price: 2},
  { title: "Sandwich", category: "Meals", price: 8},
  { title: "Water", category: "Drinks", price: 0},

];

for (const item of cafeItems) {
  show(`${item.title}: $${item.price}`);
}

// Task 5: Function with a loop (totalPrice)
function totalPrice(items) {
  let sum = 0;
  for (const item of items) {
    sum += item.price;
  }
  return sum;
}

show(`Total price of cafe items: $${totalPrice(cafeItems)}`);