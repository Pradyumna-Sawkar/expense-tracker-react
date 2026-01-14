import React from 'react';
import ExpenseItem from './ExpenseItem';

const ExpenseList = ({ transactions, onDeleteTransactions }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
          Transactions
        </h2>
        <span className="text-sm text-gray-500">
          {transactions.length} items
        </span>
      </div>

      {transactions.length === 0 && (
        <p className="text-center text-gray-500 py-6">
          No transactions yet. Add one 👆
        </p>
      )}

      <div className="space-y-3">
        {transactions.map((txn) => (
          <ExpenseItem
            key={txn.id}
            transaction={txn}
            onDelete={onDeleteTransactions}
          />
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;
