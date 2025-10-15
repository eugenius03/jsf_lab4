import React, { useState, useEffect } from 'react';
import BudgetSetup from './components/BudgetSetup';
import ExpenseTracker from './components/ExpenseTracker';
import './App.css';

function App() {
  const [budget, setBudget] = useState(null);
  const [expenses, setExpenses] = useState([]);

  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now(),
      date: new Date().toLocaleDateString()
    };
    setExpenses([...expenses, newExpense]);
  };

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const remainingBalance = budget ? budget - totalExpenses : 0;

  return (
    <div className="App">
      <div className="container">
        <h1>Personal Finance Tracker</h1>

        {budget === null ? (
          <BudgetSetup onSetBudget={setBudget} />
        ) : (
          <ExpenseTracker
            budget={budget}
            expenses={expenses}
            remainingBalance={remainingBalance}
            totalExpenses={totalExpenses}
            onAddExpense={addExpense}
          />
        )}
      </div>
    </div>
  );
}

export default App;