import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://127.0.0.1:5000";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  // 📥 Fetch transactions
  const fetchTransactions = async () => {
    try {
      const res = await axios.get(`${API}/transactions`);
      setTransactions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // ➕ Add transaction
  const addTransaction = async (e) => {
    e.preventDefault();

    if (!text || !amount) {
      alert("Enter text and amount");
      return;
    }

    try {
      await axios.post(`${API}/transactions`, {
        text,
        amount: parseFloat(amount)
      });

      setText("");
      setAmount("");
      fetchTransactions();
    } catch (err) {
      console.error(err);
    }
  };

  // ❌ Delete transaction
  const deleteTransaction = async (id) => {
    try {
      await axios.delete(`${API}/transactions/${id}`);
      fetchTransactions();
    } catch (err) {
      console.error(err);
    }
  };

  // 💰 Calculations
  const amounts = transactions.map((t) => t.amount);

  const balance = amounts.reduce((acc, item) => acc + item, 0);
  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => acc + item, 0);

  const expense =
    amounts
      .filter((item) => item < 0)
      .reduce((acc, item) => acc + item, 0) * -1;

  return (
    <div className="container">
      <h1>💰 Expense Tracker</h1>

      <h2>Balance: ₹{balance.toFixed(2)}</h2>

      <div className="inc-exp">
        <div>
          <h4>Income</h4>
          <p className="money plus">₹{income.toFixed(2)}</p>
        </div>

        <div>
          <h4>Expense</h4>
          <p className="money minus">₹{expense.toFixed(2)}</p>
        </div>
      </div>

      <form onSubmit={addTransaction}>
        <input
          type="text"
          placeholder="Enter text..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter amount..."
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button>Add Transaction</button>
      </form>

      <ul>
        {transactions.map((t) => (
          <li key={t.id} className={t.amount < 0 ? "minus" : "plus"}>
            {t.text} ₹{t.amount}
            <button onClick={() => deleteTransaction(t.id)}>x</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;