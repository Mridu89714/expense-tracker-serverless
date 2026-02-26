import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const API_BASE = "https://0wl0e8m2di.execute-api.ap-south-1.amazonaws.com/"; 
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [filterCategory, setFilterCategory] = useState("All");

  const loadExpenses = async (categoryFilter = "All") => {
    try {
      let url = `${API_BASE}/expenses`;

      if (categoryFilter !== "All" && categoryFilter !== "Others") {
        url = `${API_BASE}/expenses?category=${categoryFilter}`;
        const response = await fetch(url);
        const data = await response.json();
        setExpenses(data);
        return;
      }

      const response = await fetch(url);
      const data = await response.json();
      if (categoryFilter === "Others") {
        const filteredData = data.filter(
          (expense) =>
            !["Food", "Travel", "Entertainment"].includes(expense.category)
        );
        setExpenses(filteredData);
        return;
      }
      setExpenses(data);
    } catch (error) {
      console.error("Error loading expenses:", error);
    }
  };

  const addExpense = async () => {
    if (!amount || !category || !description) {
      alert("Please fill all fields");
      return;
    }

    try {
      await fetch(`${API_BASE}/expenses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ amount, category, description }),
      });

      setAmount("");
      setCategory("");
      setDescription("");
      loadExpenses(filterCategory);
    } catch (error) {
      console.error("Error adding expense:", error);
    }
  };

  const deleteExpense = async (id) => {
    try {
      await fetch(`${API_BASE}/expenses/${id}`, {
        method: "DELETE",
      });

      loadExpenses(filterCategory);
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const total = expenses.reduce(
    (sum, expense) => sum + parseFloat(expense.amount || 0),
    0
  );

  return (
      <div className="app-container"> 
      <h1>Expense Tracker</h1>

      <h2>Add Expense</h2>

<div className="form-row">
  <input
    type="number"
    placeholder="Amount"
    value={amount}
    onChange={(e) => setAmount(e.target.value)}
  />

  <input
    type="text"
    placeholder="Category"
    value={category}
    onChange={(e) => setCategory(e.target.value)}
  />

  <input
    type="text"
    placeholder="Description"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
  />

  <button onClick={addExpense}>Add</button>
</div>

     <div className="filter-section">
  <h2>Filter by Category</h2>

  <select
    value={filterCategory}
    onChange={(e) => {
      setFilterCategory(e.target.value);
      loadExpenses(e.target.value);
    }}
  >
    <option value="All">All</option>
    <option value="Food">Food</option>
    <option value="Travel">Travel</option>
    <option value="Entertainment">Entertainment</option>
    <option value="Others">Others</option>
  </select>
</div>

      <h2>All Expenses</h2>

<div className="expense-list">
  {expenses.map((expense) => (
    <div className="expense-card" key={expense.expenseId}>
      <div className="expense-left">
        <span className={`badge ${expense.category.toLowerCase()}`}>
          {expense.category}
        </span>
        <p className="description">{expense.description}</p>
      </div>

      <div className="expense-right">
        <h3 className="amount">₹{expense.amount}</h3>
        <button
          className="delete-btn"
          onClick={() => deleteExpense(expense.expenseId)}
        >
          Delete
        </button>
      </div>
    </div>
  ))}
</div>

     <h3 className="total">
  Total: <span className="total-amount">₹{total}</span>
     </h3>
    </div>
  );
}

export default App;