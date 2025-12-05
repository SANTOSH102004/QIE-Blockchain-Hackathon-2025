import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useWallet } from '../hooks/useWallet';
import { useLoanContract } from '../hooks/useLoanContract';
import LoanStatusCard from '../components/LoanStatusCard';

const LoanStatus = () => {
  const { address, isConnected } = useWallet();
  const { getLoanStatus, loanStatus } = useLoanContract();
  const [loan, setLoan] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchLoanStatus = async () => {
    if (isConnected && address) {
      setLoading(true);
      try {
        const status = await getLoanStatus(address);
        setLoan(status);
      } catch (error) {
        console.error('Error fetching loan status:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchLoanStatus();
  }, [address, isConnected]);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">My Loan Status</h1>
        <p className="text-gray-400">Track your micro-loan application and repayment progress</p>
        {!isConnected && (
          <div className="mt-4 p-4 bg-yellow-900/20 border border-yellow-700 rounded-lg max-w-md mx-auto">
            <p className="text-yellow-300 text-sm">
              ⚠️ Wallet not connected. Showing demo data.
            </p>
            <Link to="/wallet" className="text-qie-blue hover:underline text-sm">Connect Wallet</Link>
          </div>
        )}
      </div>

      {loading ? (
        <div className="bg-gray-800 p-8 rounded-xl shadow-lg text-center">
          <div className="animate-spin inline-block w-8 h-8 border-4 border-qie-blue border-t-transparent rounded-full mb-4"></div>
          <p className="text-lg">Loading loan status...</p>
        </div>
      ) : loan ? (
        <>
          <LoanStatusCard loan={loan} onRefresh={fetchLoanStatus} />
          {loan.status === 'Approved' && (
            <div className="mt-8 text-center">
              <Link
                to="/repay"
                className="bg-qie-blue hover:bg-blue-600 px-8 py-4 rounded-xl text-lg font-semibold transition-colors inline-flex items-center gap-2"
              >
                💰 Go to Repay Loan
              </Link>
            </div>
          )}
        </>
      ) : (
        <div className="bg-gray-800 p-8 rounded-xl shadow-lg text-center">
          <div className="text-6xl mb-4">📄</div>
          <h3 className="text-xl font-semibold mb-2">No Active Loan Found</h3>
          <p className="text-gray-400 mb-6">You haven't applied for a loan yet or your previous loan has been repaid.</p>
          <Link
            to="/loan-request"
            className="bg-qie-blue hover:bg-blue-600 px-8 py-4 rounded-xl text-lg font-semibold transition-colors inline-flex items-center gap-2"
          >
            🚀 Request a Loan
          </Link>
        </div>
      )}
    </div>
  );
};

export default LoanStatus;
