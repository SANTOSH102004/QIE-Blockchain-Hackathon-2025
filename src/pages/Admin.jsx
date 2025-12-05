import React, { useState, useEffect } from 'react';
import { useLoanContract } from '../hooks/useLoanContract';
import OraclePanel from '../components/OraclePanel';

const Admin = () => {
  const { getLoanStatus } = useLoanContract();
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [manualWallet, setManualWallet] = useState('');
  const [manualAction, setManualAction] = useState('');

  // Mock data for demonstration - in real app, this would come from backend
  useEffect(() => {
    fetchAllLoans();
  }, []);

  const fetchAllLoans = async () => {
    setLoading(true);
    try {
      // Mock loan data - in real implementation, fetch from backend
      const mockLoans = [
        { wallet: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e', amount: 50, score: 84, status: 'Approved', repaid: false },
        { wallet: '0x8ba1f109551bD432803012645ac136ddd64DBA72', amount: 25, score: 72, status: 'Pending', repaid: false },
        { wallet: '0x1234567890123456789012345678901234567890', amount: 75, score: 91, status: 'Repaid', repaid: true },
        { wallet: '0xabcdefabcdefabcdefabcdefabcdefabcdefabcd', amount: 30, score: 45, status: 'Rejected', repaid: false },
      ];
      setLoans(mockLoans);
    } catch (error) {
      console.error('Error fetching loans:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved': return 'text-green-400 bg-green-900';
      case 'Pending': return 'text-yellow-400 bg-yellow-900';
      case 'Repaid': return 'text-blue-400 bg-blue-900';
      case 'Rejected': return 'text-red-400 bg-red-900';
      default: return 'text-gray-400 bg-gray-700';
    }
  };

  const handleManualAction = async (action) => {
    if (!manualWallet) {
      alert('Please enter a wallet address');
      return;
    }

    try {
      // Mock manual action - in real implementation, call contract or backend
      alert(`${action} action performed for wallet: ${manualWallet}`);
      setManualWallet('');
      // Refresh loans after action
      fetchAllLoans();
    } catch (error) {
      console.error('Error performing manual action:', error);
      alert('Failed to perform action');
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-gray-400">Manage oracle prices and oversee loan applications</p>
      </div>

      {/* Oracle Panel */}
      <div className="mb-8">
        <OraclePanel />
      </div>

      {/* Loan Overview */}
      <div className="bg-gray-800 p-6 rounded-xl shadow-lg mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Loan Overview</h2>
          <button
            onClick={fetchAllLoans}
            disabled={loading}
            className="bg-qie-blue hover:bg-blue-600 px-4 py-2 rounded-lg font-semibold transition-colors disabled:opacity-50"
          >
            {loading ? '🔄 Loading...' : '🔄 Refresh'}
          </button>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin inline-block w-8 h-8 border-4 border-qie-blue border-t-transparent rounded-full mb-4"></div>
            <p>Loading loan data...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="pb-3 font-semibold text-gray-300">Wallet Address</th>
                  <th className="pb-3 font-semibold text-gray-300">Amount (LNT)</th>
                  <th className="pb-3 font-semibold text-gray-300">Score</th>
                  <th className="pb-3 font-semibold text-gray-300">Status</th>
                  <th className="pb-3 font-semibold text-gray-300">Repaid</th>
                </tr>
              </thead>
              <tbody>
                {loans.map((loan, index) => (
                  <tr key={index} className="border-b border-gray-700/50 hover:bg-gray-700/30">
                    <td className="py-3 font-mono text-sm">
                      {loan.wallet.slice(0, 6)}...{loan.wallet.slice(-4)}
                    </td>
                    <td className="py-3 font-semibold">{loan.amount}</td>
                    <td className="py-3">{loan.score}/100</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(loan.status)}`}>
                        {loan.status}
                      </span>
                    </td>
                    <td className="py-3">
                      {loan.repaid ? (
                        <span className="text-green-400">✓ Yes</span>
                      ) : (
                        <span className="text-red-400">✗ No</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {loans.length === 0 && !loading && (
          <div className="text-center py-8 text-gray-400">
            No loans found
          </div>
        )}
      </div>

      {/* Manual Override */}
      <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold mb-6">Manual Override</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Wallet Address
            </label>
            <input
              type="text"
              value={manualWallet}
              onChange={(e) => setManualWallet(e.target.value)}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-qie-blue focus:outline-none"
              placeholder="0x..."
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => handleManualAction('Approve')}
              className="flex-1 bg-green-600 hover:bg-green-700 px-4 py-3 rounded-lg font-semibold transition-colors"
            >
              ✅ Approve Loan
            </button>
            <button
              onClick={() => handleManualAction('Reject')}
              className="flex-1 bg-red-600 hover:bg-red-700 px-4 py-3 rounded-lg font-semibold transition-colors"
            >
              ❌ Reject Loan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
