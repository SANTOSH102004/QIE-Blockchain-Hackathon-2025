import React, { useState } from 'react';

const LoanForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    amount: '',
    purpose: 'Education',
    accepted: false
  });

  const [amountError, setAmountError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });

    // Clear amount error when user starts typing
    if (name === 'amount') {
      setAmountError('');
    }
  };

  const validateAmount = (amount) => {
    const numAmount = parseFloat(amount);
    if (!amount || numAmount < 10) {
      return 'Minimum loan amount is 10 LNT';
    }
    if (numAmount > 100) {
      return 'Maximum loan amount is 100 LNT';
    }
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const error = validateAmount(formData.amount);
    if (error) {
      setAmountError(error);
      return;
    }

    onSubmit(formData);
  };

  const quickAmounts = [10, 25, 50, 75, 100];

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 shadow-2xl">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Request Your Loan</h2>
        <p className="text-gray-400">Get AI-powered approval in seconds</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Loan Amount Section */}
        <div className="space-y-4">
          <label className="block text-sm font-semibold text-gray-300">
            Loan Amount (LNT)
          </label>

          {/* Quick Amount Buttons */}
          <div className="grid grid-cols-5 gap-2 mb-4">
            {quickAmounts.map((amount) => (
              <button
                key={amount}
                type="button"
                onClick={() => setFormData({...formData, amount: amount.toString()})}
                className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                  formData.amount === amount.toString()
                    ? 'bg-qie-blue text-white shadow-lg'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {amount}
              </button>
            ))}
          </div>

          {/* Amount Input */}
          <div className="relative">
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              className={`w-full p-4 bg-gray-700 border-2 rounded-xl text-white placeholder-gray-400 text-lg font-semibold focus:outline-none focus:ring-2 transition-all ${
                amountError
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-600 focus:border-qie-blue focus:ring-qie-blue'
              }`}
              placeholder="Enter amount (10-100 LNT)"
              min="10"
              max="100"
              required
            />
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
              LNT
            </div>
          </div>

          {amountError && (
            <p className="text-red-400 text-sm flex items-center">
              <span className="mr-2">⚠️</span>
              {amountError}
            </p>
          )}

          <p className="text-xs text-gray-500">
            💡 Choose between 10-100 LNT based on your needs
          </p>
        </div>

        {/* Purpose Section */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-gray-300">
            Loan Purpose
          </label>
          <div className="relative">
            <select
              name="purpose"
              value={formData.purpose}
              onChange={handleChange}
              className="w-full p-4 bg-gray-700 border-2 border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-qie-blue focus:border-qie-blue appearance-none cursor-pointer"
            >
              <option value="Education">🎓 Education</option>
              <option value="Emergency">🚨 Emergency</option>
              <option value="Business">💼 Business</option>
              <option value="Medical">🏥 Medical</option>
              <option value="Home">🏠 Home Improvement</option>
              <option value="Vehicle">🚗 Vehicle</option>
              <option value="Travel">✈️ Travel</option>
              <option value="Other">📦 Other</option>
            </select>
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
              ▼
            </div>
          </div>
        </div>

        {/* Terms Acceptance */}
        <div className="space-y-4">
          <div className="flex items-start space-x-3 p-4 bg-gray-700/50 rounded-xl border border-gray-600">
            <input
              type="checkbox"
              name="accepted"
              checked={formData.accepted}
              onChange={handleChange}
              className="mt-1 w-4 h-4 text-qie-blue bg-gray-700 border-gray-600 rounded focus:ring-qie-blue focus:ring-2"
              required
            />
            <div className="flex-1">
              <label className="text-sm text-gray-300 cursor-pointer">
                I accept the{' '}
                <a href="#" className="text-qie-blue hover:text-blue-400 underline">
                  loan terms and conditions
                </a>
                {' '}and understand the{' '}
                <a href="#" className="text-qie-blue hover:text-blue-400 underline">
                  repayment policy
                </a>
              </label>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-qie-blue to-blue-600 hover:from-blue-600 hover:to-qie-blue text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-qie-blue focus:ring-offset-2 focus:ring-offset-gray-800"
        >
          🚀 Request Loan Analysis
        </button>

        {/* Additional Info */}
        <div className="text-center space-y-2">
          <p className="text-xs text-gray-500">
            ⚡ Instant AI-powered approval • 🛡️ Secured by blockchain • 💰 No hidden fees
          </p>
          <p className="text-xs text-gray-600">
            Your data is encrypted and secure
          </p>
        </div>
      </form>
    </div>
  );
};

export default LoanForm;
