import React from 'react';
import AddExpenseForm from './AddExpenseForm';
import ExpenseList from './ExpenseList';
import ExpenseChart from './ExpenseChart';

const ExpenseTracker = ({ 
  budget, 
  expenses, 
  remainingBalance, 
  totalExpenses, 
  onAddExpense 
}) => {
  return (
    <div className="expense-tracker">
      <div className="balance-section">
        <div className="balance-card">
          <h3>Budget Overview</h3>
          <div className="balance-details">
            <div className="balance-item">
              <span className="label">Initial Budget:</span>
              <span className="amount">${budget.toFixed(2)}</span>
            </div>
            <div className="balance-item">
              <span className="label">Total Spent:</span>
              <span className="amount">${totalExpenses.toFixed(2)}</span>
            </div>
            <div className="balance-item">
              <span className="label">Remaining:</span>
              <span className={`amount ${remainingBalance >= 0 ? 'positive' : 'negative'}`}>
                ${remainingBalance.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <AddExpenseForm onAddExpense={onAddExpense} />

      <div className="main-content">
        <div className="content-section">
          <ExpenseList expenses={expenses} totalExpenses={totalExpenses} />
        </div>

        <div className="content-section">
          <ExpenseChart expenses={expenses} />
        </div>
      </div>
    </div>
  );
};

export default ExpenseTracker;