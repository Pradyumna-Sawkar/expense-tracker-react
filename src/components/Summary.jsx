import React from 'react';
import SummaryChart from "./SummaryChart";


const Summary = ({ transactions }) => {
  let income = 0;
  let expense = 0;

  transactions.forEach((t) => {
    if (t.type.toLowerCase() === "income") {
      income += Number(t.amount);
    } else {
      expense += Number(t.amount);
    }
  });

  const balance = income - expense;

  return (

    
    <div className="bg-white rounded-xl shadow-md p-6 mb-6">

      {(income > 0 || expense > 0) && (
        <SummaryChart income={income} expense={expense} />
      )}

      <h2 className="text-gray-500 text-sm uppercase tracking-wide">
        Total Balance
      </h2>

      <p className="text-3xl font-bold text-gray-800 mt-2">
        ₹{balance}
      </p>

      <div className="flex justify-between mt-6">
        {/* Income */}
        <div className="text-center">
          <p className="text-sm text-gray-500">Income</p>
          <p className="text-lg font-semibold text-green-600">
            +₹{income}
          </p>
        </div>

        {/* Expense */}
        <div className="text-center">
          <p className="text-sm text-gray-500">Expense</p>
          <p className="text-lg font-semibold text-red-500">
            -₹{expense}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Summary;
