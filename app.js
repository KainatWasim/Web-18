let total = 0;

    function addExpense() {
      const name = document.getElementById("expenseName").value.trim();
      const amount = document.getElementById("expenseAmount").value.trim();
      const list = document.getElementById("expenseList");
      const totalAmount = document.getElementById("totalAmount");

      if (name === "" || amount === "") {
        alert("Please enter both name and amount!");
        return;
      }

      const li = document.createElement("li");
      li.className = "expense-item";
      li.innerHTML = `<span>${name} - PKR ${amount}</span> 
                      <button class="delete-btn" onclick="deleteExpense(this, ${amount})">Delete</button>`;

      list.appendChild(li);

      total += Number(amount);
      totalAmount.textContent = total;

      // Clear input fields
      document.getElementById("expenseName").value = "";
      document.getElementById("expenseAmount").value = "";
    }

    function deleteExpense(button, amount) {
      const li = button.parentElement;
      li.remove();
      total -= Number(amount);
      document.getElementById("totalAmount").textContent = total;
    }
  