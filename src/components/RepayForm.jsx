import React, { useState } from 'react';

const RepayForm = ({ loanAmount }) => {
  const [repayAmount, setRepayAmount] = useState(loanAmount);

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
      <h3 className="text-xl mb-4">Repay Loan</h3>
      <p>Loan amount due: {loanAmount} LNT</p>
      <p>Token balance: 100 LNT</p> {/* Placeholder */}
      <input
        type="number"
        value={repayAmount}
        onChange={(e) => setRepayAmount(e.target.value)}
        className="w-full p-2 mb-4 bg-gray-700 rounded"
        placeholder="Repay amount"
      />
      <button className="bg-qie-blue px-4 py-2 rounded w-full mb-2">Approve LNT (ERC20 approve)</button>
      <button className="bg-green-600 px-4 py-2 rounded w-full">Repay Loan (contract call)</button>
    </div>
  );
};

export default RepayForm;
