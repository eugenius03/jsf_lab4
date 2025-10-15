import React from 'react';

const ExpenseList = ({ expenses, totalExpenses }) => {
  if (expenses.length === 0) {
    return (
      <div className="card">
        <h3>Expense History</h3>
        <div className="no-expenses">
          <p>No expenses added yet. Start by adding your first expense above!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>Expense History</h3>

      <div className="expense-list">
        {expenses.map(expense => (
          <div key={expense.id} className="expense-item">
            <div className="expense-details">
              <div className="expense-name">{expense.name}</div>
              <div className="expense-meta">
                <span className="category-tag">{expense.category}</span>
                <span className="date">{expense.date}</span>
              </div>
            </div>
            <div className="expense-amount">
              ${expense.amount.toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <div className="total-expenses">
        <strong>Total Expenses: ${totalExpenses.toFixed(2)}</strong>
      </div>
    </div>
  );
};

export default ExpenseList;