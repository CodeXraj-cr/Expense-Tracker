
// Take initial balance from user

let balance = Number(prompt("How much money do you have?"));

while (!Number.isFinite(balance) || balance <= 0) {
    balance = Number(prompt("Enter a valid positive balance:"));
}

let totalExpense = 0;

// Access HTML elements

let form = document.getElementById("expenseForm");
let balanceDisplay = document.getElementById("balance");
let expenseDisplay = document.getElementById("totalExpense");

// Display initial balance

balanceDisplay.innerText = "₹" + balance;

// Handle form submission

form.addEventListener("submit", (e) => {

    e.preventDefault(); 

    let amount = Number(document.getElementById("amount").value);

    // Validate expense

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Enter a va lid amount!");
        return;
    }

    if (amount > balance) {
        alert("Insufficient balance!");
        return;
    }

    // Calculate balance and expenses

    balance -= amount;

    totalExpense += amount;

    // Update the webpage

    balanceDisplay.innerText = "₹" + balance.toFixed(2);

    expenseDisplay.innerText = "₹" + totalExpense.toFixed(2);

    // Clear input fields

    form.reset();

});
