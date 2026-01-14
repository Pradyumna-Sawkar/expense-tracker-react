import React from 'react';

const ExpenseItem = ({ transaction, onDelete }) => {
  const isIncome = transaction.type.toLowerCase() === "income";

  return (
    <div className="flex justify-between items-center border rounded-lg p-3 hover:bg-gray-50 transition">
      {/* Left */}
      <div>
        <p className="font-medium text-gray-800">
          {transaction.title}
        </p>

        <p className="text-xs text-gray-500">
          {transaction.category} • {transaction.date}
        </p>
      </div>

      {/* Right */}
      <div className="text-right">
        <p
          className={`font-semibold ${
            isIncome ? "text-green-600" : "text-red-500"
          }`}
        >
          {isIncome ? "+" : "-"}₹{transaction.amount}
        </p>

        <button
          onClick={() => onDelete(transaction.id)}
          className="text-xs text-red-500 hover:underline mt-1"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default ExpenseItem;
