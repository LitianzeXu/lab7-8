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
const stuName = "Litianze Xu";
const city = "Toronto";
let visits = 0;
visits = visits + 1;
show(`Hello, ${stuName} from ${city}, Visits: ${visits}`);

// Task 2: Function and if (ticketLabel)
function ticketLabel(age){
  if (age < 12){
    return "Child";
  }else if (age < 65){
    return "Adult";
  }else{
    return "Senior";
  }
}
show(ticketLabel(8));
show(ticketLabel(30));
show(ticketLabel(70));

// Task 3: Array of places
const places = ["Toronto", "New York", "Seoul", "Tokyo", "Beijing"];
show(`There are ${places.length} places`);
show(`The last place is ${places[4]}`);
for (const place of places) {
  show(place);
}

// Task 4: Array of objects
const products = [
  {title:"Latte", category:"Drinks", price: 4},
  {title:"Croissant", category:"Bakery", price: 5},
  {title:"Americano", category:"Drinks", price: 2},
  {title:"Black Tea", category:"Drinks", price: 3},
];
for (const product of products){
  show(`${product.title}: $${product.price}`);
}

// Task 5: Function with a loop (totalPrice)
function totalPrice(items){
  let total = 0;
  for (const item of items){
    total = total + item.price;
  }
  return total
}
show(`The total price is $${totalPrice(products)} `);