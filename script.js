// Demonstrating var, let, and const (Q2a)
var shopName = "Tumaini Shop";
let currentOrderTotal = 0;
const CURRENCY = "KSh";

// Function to validate inputs and calculate total cost (Q2b)
function calculateTotal(quantity, price) {
  if (quantity <= 0 || price <= 0 || isNaN(quantity) || isNaN(price)) {
    return "Invalid input: Quantity and price must be positive numbers.";
  }

  const total = quantity * price;
  return total;
}

// Event Listener 1: DOM Form Calculation on Button Click (Q2c)
document.getElementById("calculateBtn").addEventListener("click", function(event) {
  event.preventDefault();

  const price = parseFloat(document.getElementById("priceInput").value);
  const quantity = parseInt(document.getElementById("quantityInput").value);
  const resultDisplay = document.getElementById("resultDisplay");

  const result = calculateTotal(quantity, price);

  if (typeof result === "number") {
    currentOrderTotal = result;
    resultDisplay.style.backgroundColor = "#d8f3dc";
    resultDisplay.style.color = "#1b4332";
    resultDisplay.textContent = "Total Cost: " + CURRENCY + " " + result.toLocaleString("en-KE", { minimumFractionDigits: 2 });
  } else {
    resultDisplay.style.backgroundColor = "#f8d7da";
    resultDisplay.style.color = "#842029";
    resultDisplay.textContent = result;
  }
});

// Event Listener 2: BOM Prompt/Alert Calculation on Button Click (Q2c BOM option)
document.getElementById("bomCalculateBtn").addEventListener("click", function() {
  const price = parseFloat(window.prompt("Welcome to " + shopName + "! Enter the product price (" + CURRENCY + "):"));
  const quantity = parseInt(window.prompt("Enter the quantity you wish to purchase:"));

  const result = calculateTotal(quantity, price);

  if (typeof result === "number") {
    window.alert("Total Cost: " + CURRENCY + " " + result.toFixed(2));
  } else {
    window.alert(result);
  }
});

// Event Listener 3: Toggle Visibility of the Navigation Menu (Q2d)
function setupNavToggle() {
  const menuBtn = document.getElementById("menuToggleBtn");
  const navMenu = document.getElementById("navMenu");

  menuBtn.addEventListener("click", function() {
    navMenu.classList.toggle("hidden");
  });
}

// Helper function to pre-fill calculator when clicking a product card button
function fillCalculator(productPrice) {
  document.getElementById("priceInput").value = productPrice;
  document.getElementById("quantityInput").value = 1;
  document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
}

// Initialize Navigation Toggle
setupNavToggle();