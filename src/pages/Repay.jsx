import React from 'react';
import RepayForm from '../components/RepayForm';

const Repay = () => {
  // Placeholder loan amount
  const loanAmount = 50;

  return (
    <div className="max-w-md mx-auto">
      <RepayForm loanAmount={loanAmount} />
    </div>
  );
};

export default Repay;
