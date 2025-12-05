import React from 'react';

const LoanStatusCard = ({ loan, onRefresh }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved':
        return 'text-green-400 bg-green-900';
      case 'Pending':
        return 'text-yellow-400 bg-yellow-900';
      case 'Repaid':
        return 'text-blue-400 bg-blue-900';
      case 'Rejected':
        return 'text-red-400 bg-red-900';
      default:
        return 'text-gray-400 bg-gray-700';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Approved':
        return '✓';
      case 'Pending':
        return '⏳';
      case 'Repaid':
        return '💰';
      case 'Rejected':
        return '✗';
      default:
        return '❓';
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold">Loan Details</h3>
        <button
          onClick={onRefresh}
          className="bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded-lg text-sm transition-colors"
          title="Refresh Status"
        >
          🔄 Refresh
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-gray-300">Loan Amount:</span>
          <span className="font-semibold text-lg">{loan.amount} LNT</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-300">Trust Score:</span>
          <span className="font-semibold">{loan.score}/100</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-300">Status:</span>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(loan.status)}`}>
            {getStatusIcon(loan.status)} {loan.status}
          </span>
        </div>

        {loan.tokensReceived && (
          <div className="flex justify-between items-center">
            <span className="text-gray-300">Tokens Received:</span>
            <span className="font-semibold text-lg">{loan.tokensReceived} LNT</span>
          </div>
        )}

        {loan.status === 'Approved' && (
          <div className="mt-6 p-4 bg-green-900/20 border border-green-700 rounded-lg">
            <p className="text-green-300 text-sm">
              🎉 Your loan has been approved! You can now proceed to repayment.
            </p>
          </div>
        )}

        {loan.status === 'Pending' && (
          <div className="mt-6 p-4 bg-yellow-900/20 border border-yellow-700 rounded-lg">
            <p className="text-yellow-300 text-sm">
              ⏳ Your loan application is being processed. Please check back later.
            </p>
          </div>
        )}

        {loan.status === 'Rejected' && (
          <div className="mt-6 p-4 bg-red-900/20 border border-red-700 rounded-lg">
            <p className="text-red-300 text-sm">
              ❌ Your loan application was not approved. You can try again with a different amount.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoanStatusCard;
