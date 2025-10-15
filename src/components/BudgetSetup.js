import React, { useState } from 'react';

const BudgetSetup = ({ onSetBudget }) => {
  const [budgetInput, setBudgetInput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = parseFloat(budgetInput);

    if (isNaN(amount) || amount <= 0) {
      setError('Please enter a valid positive amount');
      return;
    }

    setError('');
    onSetBudget(amount);
  };

  return (
    <div className="budget-setup">
      <div className="card">
        <h2>Set Your Initial Budget</h2>
        <p>Enter the amount of money you have available to track your expenses.</p>

        <form onSubmit={handleSubmit} className="budget-form">
          <div className="form-group">
            <label htmlFor="budget">Initial Budget ($)</label>
            <input
              type="number"
              id="budget"
              value={budgetInput}
              onChange={(e) => setBudgetInput(e.target.value)}
              placeholder="Enter your budget amount"
              step="0.01"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="btn btn-primary">
            Set Budget
          </button>
        </form>
      </div>
    </div>
  );
};

export default BudgetSetup;