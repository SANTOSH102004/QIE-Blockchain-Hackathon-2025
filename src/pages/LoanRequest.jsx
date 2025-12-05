import React, { useState, useCallback, useEffect } from 'react';
import LoanForm from '../components/LoanForm';
import ScoreLoader from '../components/ScoreLoader';
import ScoreCard from '../components/ScoreCard';

// Constants for better maintainability
const LOAN_REQUEST_PHASES = {
  IDLE: 'idle',
  SUBMITTING: 'submitting',
  ANALYZING: 'analyzing',
  RESULT: 'result',
  ERROR: 'error'
};

const ANALYSIS_DURATION = 3000; // ms
const MOCK_SCORE = 84;

// Calculator types
const CALCULATOR_TYPES = {
  LOAN: 'loan',
  GST: 'gst',
  CURRENCY: 'currency',
  INVESTMENT: 'investment'
};

// Currency exchange rates (mock data)
const CURRENCY_RATES = {
  USD: 1,
  EUR: 0.85,
  GBP: 0.73,
  JPY: 110.0,
  AUD: 1.35,
  CAD: 1.25,
  INR: 74.5,
  LNT: 0.1 // Crypto token
};

// GST rates by country/region
const GST_RATES = {
  'India': 18,
  'Canada': 5,
  'Australia': 10,
  'UK': 20,
  'Singapore': 8,
  'Malaysia': 6,
  'UAE': 5,
  'USA': 0
};

// Loan amount suggestions based on wallet activity
const LOAN_SUGGESTIONS = [
  { amount: 10, label: 'Starter Loan', description: 'Perfect for small expenses' },
  { amount: 25, label: 'Standard Loan', description: 'Most popular choice' },
  { amount: 50, label: 'Premium Loan', description: 'For larger needs' },
  { amount: 100, label: 'Maximum Loan', description: 'Full borrowing limit' }
];

// Educational tips for users
const LOAN_TIPS = [
  "💡 Higher scores get better interest rates",
  "🎯 Use loans for productive purposes to improve future scores",
  "⚡ Gasless transactions mean no extra fees",
  "🔒 All loans are secured by smart contracts"
];

// Loan purposes with icons and descriptions
const LOAN_PURPOSES = [
  { id: 'business', label: 'Business Investment', icon: '💼', description: 'Expand your business operations' },
  { id: 'education', label: 'Education', icon: '🎓', description: 'Fund your learning journey' },
  { id: 'emergency', label: 'Emergency', icon: '🚨', description: 'Cover unexpected expenses' },
  { id: 'home', label: 'Home Improvement', icon: '🏠', description: 'Upgrade your living space' },
  { id: 'vehicle', label: 'Vehicle Purchase', icon: '🚗', description: 'Buy or maintain transportation' },
  { id: 'medical', label: 'Medical Expenses', icon: '🏥', description: 'Healthcare and wellness costs' },
  { id: 'travel', label: 'Travel & Vacation', icon: '✈️', description: 'Plan your dream getaway' },
  { id: 'other', label: 'Other', icon: '📦', description: 'Personal or miscellaneous needs' }
];

// Interest rate tiers based on score
const INTEREST_RATES = {
  excellent: { minScore: 80, rate: 5.99, label: 'Excellent' },
  good: { minScore: 65, rate: 8.99, label: 'Good' },
  fair: { minScore: 50, rate: 12.99, label: 'Fair' },
  poor: { minScore: 0, rate: 18.99, label: 'Poor' }
};

// Risk assessment levels
const RISK_LEVELS = {
  low: { label: 'Low Risk', color: 'text-green-400', bg: 'bg-green-900/20', border: 'border-green-500/50' },
  medium: { label: 'Medium Risk', color: 'text-yellow-400', bg: 'bg-yellow-900/20', border: 'border-yellow-500/50' },
  high: { label: 'High Risk', color: 'text-red-400', bg: 'bg-red-900/20', border: 'border-red-500/50' }
};

// Recent loan history (mock data)
const RECENT_LOANS = [
  { id: 1, amount: 25, status: 'active', dueDate: '2024-02-15', remaining: 18.50 },
  { id: 2, amount: 15, status: 'paid', dueDate: '2024-01-10', remaining: 0 },
  { id: 3, amount: 50, status: 'active', dueDate: '2024-03-01', remaining: 42.30 }
];

const LoanRequest = () => {
  const [phase, setPhase] = useState(LOAN_REQUEST_PHASES.IDLE);
  const [score, setScore] = useState(null);
  const [riskLevel, setRiskLevel] = useState(null);
  const [stats, setStats] = useState(null);
  const [approved, setApproved] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState(null);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [selectedPurpose, setSelectedPurpose] = useState(null);
  const [calculatorAmount, setCalculatorAmount] = useState(25);
  const [calculatorTerm, setCalculatorTerm] = useState(12);
  const [showCalculator, setShowCalculator] = useState(false);

  // Real API call to request loan analysis from backend
  const requestLoanAnalysis = useCallback(async (loanData) => {
    try {
      const response = await fetch('http://localhost:3001/api/request-loan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          wallet: loanData.walletAddress, // Assuming wallet address is passed in form data
          amount: loanData.amount
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to analyze loan request');
      }

      const result = await response.json();
      return result;
    } catch (err) {
      console.error('AI Scoring API Error:', err);
      throw new Error('Failed to analyze loan request. Please check your connection and try again.');
    }
  }, []);

  // Handle form submission
  const handleLoanSubmit = useCallback(async (submittedFormData) => {
    try {
      setPhase(LOAN_REQUEST_PHASES.SUBMITTING);
      setError(null);
      setFormData(submittedFormData);

      // Transition to analysis phase
      setPhase(LOAN_REQUEST_PHASES.ANALYZING);

      // Request loan analysis
      const analysisResult = await requestLoanAnalysis(submittedFormData);

      // Set score and additional data, then transition to result phase
      setScore(analysisResult.score);
      setRiskLevel(analysisResult.riskLevel);
      setStats(analysisResult.stats);
      setApproved(analysisResult.approved);
      setPhase(LOAN_REQUEST_PHASES.RESULT);

    } catch (err) {
      setError(err.message);
      setPhase(LOAN_REQUEST_PHASES.ERROR);
    }
  }, [requestLoanAnalysis]);

  // Handle loan application
  const handleApplyLoan = useCallback(async () => {
    try {
      // TODO: Implement actual loan application logic
      console.log('Applying for loan with data:', formData, 'Score:', score);

      // Simulate application process
      alert('Loan application submitted successfully!');

      // Reset form for new request
      setPhase(LOAN_REQUEST_PHASES.IDLE);
      setScore(null);
      setFormData(null);
      setError(null);

    } catch (err) {
      setError('Failed to apply for loan. Please try again.');
      setPhase(LOAN_REQUEST_PHASES.ERROR);
    }
  }, [formData, score]);

  // Handle retry after error
  const handleRetry = useCallback(() => {
    setPhase(LOAN_REQUEST_PHASES.IDLE);
    setError(null);
    setScore(null);
  }, []);

  // Rotate tips every 5 seconds
  useEffect(() => {
    const tipInterval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % LOAN_TIPS.length);
    }, 5000);

    return () => clearInterval(tipInterval);
  }, []);

  // Progress bar for analysis phase
  useEffect(() => {
    if (phase === LOAN_REQUEST_PHASES.ANALYZING) {
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            return 100;
          }
          return prev + 10;
        });
      }, ANALYSIS_DURATION / 10);

      return () => clearInterval(progressInterval);
    } else {
      setProgress(0);
    }
  }, [phase]);

  // Handle loan suggestion selection
  const handleSuggestionSelect = useCallback((amount) => {
    // This would pre-fill the form with the selected amount
    console.log('Selected loan amount:', amount);
  }, []);

  // Handle loan purpose selection
  const handlePurposeSelect = useCallback((purposeId) => {
    setSelectedPurpose(purposeId);
  }, []);

  // Calculate loan payments
  const calculateLoan = useCallback((amount, term, score = MOCK_SCORE) => {
    const rateTier = Object.values(INTEREST_RATES).find(tier => score >= tier.minScore) || INTEREST_RATES.poor;
    const annualRate = rateTier.rate / 100;
    const monthlyRate = annualRate / 12;
    const monthlyPayment = (amount * monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
    const totalPayment = monthlyPayment * term;
    const totalInterest = totalPayment - amount;

    return {
      monthlyPayment: monthlyPayment.toFixed(2),
      totalPayment: totalPayment.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
      interestRate: rateTier.rate,
      rateTier: rateTier.label
    };
  }, []);

  // Get current loan calculation
  const loanCalculation = calculateLoan(calculatorAmount, calculatorTerm);

  // Render different phases
  const renderContent = () => {
    switch (phase) {
      case LOAN_REQUEST_PHASES.IDLE:
        return <LoanForm onSubmit={handleLoanSubmit} />;

      case LOAN_REQUEST_PHASES.SUBMITTING:
        return (
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-qie-blue mx-auto mb-4"></div>
            <p className="text-gray-400">Submitting your loan request...</p>
          </div>
        );

      case LOAN_REQUEST_PHASES.ANALYZING:
        return <ScoreLoader />;

      case LOAN_REQUEST_PHASES.RESULT:
        return <ScoreCard
          score={score}
          riskLevel={riskLevel}
          stats={stats}
          approved={approved}
          onApply={handleApplyLoan}
        />;

      case LOAN_REQUEST_PHASES.ERROR:
        return (
          <div className="bg-red-900/20 border border-red-500/50 rounded-xl p-6 text-center">
            <div className="text-red-400 text-4xl mb-4">⚠️</div>
            <h3 className="text-xl font-semibold mb-2 text-white">Request Failed</h3>
            <p className="text-gray-400 mb-4">{error}</p>
            <button
              onClick={handleRetry}
              className="bg-qie-blue px-6 py-2 rounded hover:bg-blue-600 transition-colors"
            >
              Try Again
            </button>
          </div>
        );

      default:
        return <LoanForm onSubmit={handleLoanSubmit} />;
    }
  };

  return (
    <div className="max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto">
      <header className="text-center mb-8 xl:mb-12 2xl:mb-16">
        <h1 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold mb-2">Request Loan</h1>
        <p className="text-gray-400 text-base xl:text-lg 2xl:text-xl">Get instant AI-powered loan approval</p>
      </header>

      {/* Educational Tip */}
      <div className="mb-6 xl:mb-8 2xl:mb-10 bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-500/30 rounded-xl xl:rounded-2xl p-4 xl:p-6 2xl:p-8">
        <div className="flex items-center space-x-3 xl:space-x-4">
          <div className="text-2xl xl:text-3xl 2xl:text-4xl">💡</div>
          <p className="text-sm xl:text-base 2xl:text-lg text-gray-300 flex-1">{LOAN_TIPS[currentTipIndex]}</p>
          <div className="flex space-x-1 xl:space-x-2">
            {LOAN_TIPS.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 xl:w-3 xl:h-3 2xl:w-4 2xl:h-4 rounded-full transition-colors ${
                  index === currentTipIndex ? 'bg-qie-blue' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 xl:gap-8 2xl:gap-10">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {renderContent()}
        </div>

        {/* Sidebar with Suggestions - Cleaner Layout for Large Displays */}
        <div className="space-y-8">
          {/* Loan Calculator - Full Width */}
          <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-white">💰 Loan Calculator</h3>
              <button
                onClick={() => setShowCalculator(!showCalculator)}
                className="text-qie-blue hover:text-blue-400 text-sm font-semibold px-4 py-2 rounded-xl hover:bg-qie-blue/10 transition-all duration-200 border border-qie-blue/30 hover:border-qie-blue/60"
              >
                {showCalculator ? 'Hide Calculator' : 'Show Calculator'}
              </button>
            </div>

            {showCalculator && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-4">
                      Loan Amount: <span className="text-qie-blue font-bold text-lg">{calculatorAmount} LNT</span>
                    </label>
                    <input
                      type="range"
                      min="5"
                      max="100"
                      value={calculatorAmount}
                      onChange={(e) => setCalculatorAmount(Number(e.target.value))}
                      className="w-full h-4 bg-gray-700 rounded-lg appearance-none cursor-pointer slider-blue"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-4">
                      Term: <span className="text-qie-blue font-bold text-lg">{calculatorTerm} months</span>
                    </label>
                    <input
                      type="range"
                      min="3"
                      max="24"
                      value={calculatorTerm}
                      onChange={(e) => setCalculatorTerm(Number(e.target.value))}
                      className="w-full h-4 bg-gray-700 rounded-lg appearance-none cursor-pointer slider-blue"
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-gray-700 to-gray-800 rounded-2xl p-6 space-y-4 border border-gray-600">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-sm text-gray-400 mb-1">Interest Rate</div>
                      <div className="text-2xl font-bold text-qie-blue">{loanCalculation.interestRate}%</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-400 mb-1">Monthly Payment</div>
                      <div className="text-2xl font-bold text-white">{loanCalculation.monthlyPayment} LNT</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-400 mb-1">Total Payment</div>
                      <div className="text-2xl font-bold text-green-400">{loanCalculation.totalPayment} LNT</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Loan Options - Full Width */}
          <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 shadow-xl">
            <h3 className="text-2xl font-bold mb-6 text-white">⚡ Quick Loan Options</h3>
            <div className="grid grid-cols-1 gap-4">
              {LOAN_SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion.amount}
                  onClick={() => handleSuggestionSelect(suggestion.amount)}
                  className="w-full text-left p-6 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 rounded-2xl transition-all duration-300 hover:scale-[1.02] border border-gray-600 hover:border-qie-blue/50 hover:shadow-xl hover:shadow-qie-blue/10"
                >
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <div className="font-bold text-white text-lg">{suggestion.label}</div>
                      <div className="text-sm text-gray-400 mt-1">{suggestion.description}</div>
                    </div>
                    <div className="text-qie-blue font-bold text-2xl ml-4">{suggestion.amount} LNT</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Progress Indicator for Analysis */}
          {phase === LOAN_REQUEST_PHASES.ANALYZING && (
            <div className="bg-gradient-to-r from-qie-blue/10 to-blue-900/10 border border-qie-blue/30 rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold mb-6 text-white">🔄 Analysis in Progress...</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-lg">Processing your wallet data</span>
                  <span className="text-qie-blue font-bold text-2xl">{progress}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-6 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-qie-blue to-blue-500 h-full rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-sm text-gray-400 text-center">This usually takes 2-3 seconds</p>
              </div>
            </div>
          )}

          {/* Platform Stats & Risk Assessment - Side by Side */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 shadow-xl">
              <h3 className="text-2xl font-bold mb-6 text-white">📊 Platform Stats</h3>
              <div className="space-y-5">
                <div className="flex justify-between items-center p-4 bg-gray-700/50 rounded-xl">
                  <span className="text-gray-400">Total Loans Issued</span>
                  <span className="text-white font-bold text-2xl">1,247</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-700/50 rounded-xl">
                  <span className="text-gray-400">Average Approval Rate</span>
                  <span className="text-green-400 font-bold text-2xl">87%</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-700/50 rounded-xl">
                  <span className="text-gray-400">Average Processing Time</span>
                  <span className="text-qie-blue font-bold text-2xl">3.2s</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 shadow-xl">
              <h3 className="text-2xl font-bold mb-6 text-white">🛡️ Risk Assessment</h3>
              <div className="bg-gradient-to-r from-green-900/20 to-green-800/20 border border-green-500/30 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-bold text-green-400 text-xl">Low Risk</span>
                  <span className="text-4xl">🛡️</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-4 mb-4">
                  <div className="bg-green-500 h-4 rounded-full w-4/5 transition-all duration-1000"></div>
                </div>
                <p className="text-sm text-gray-300 mb-3">Based on your wallet activity</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400">Current Score</span>
                  <span className="text-qie-blue font-bold text-lg">{MOCK_SCORE}/100</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Loans - Full Width */}
          <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 shadow-xl">
            <h3 className="text-2xl font-bold mb-6 text-white">📋 Recent Loans</h3>
            <div className="space-y-5">
              {RECENT_LOANS.map((loan) => (
                <div key={loan.id} className="bg-gradient-to-r from-gray-700 to-gray-800 rounded-2xl p-6 border border-gray-600">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-white font-bold text-xl">{loan.amount} LNT</span>
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      loan.status === 'active'
                        ? 'bg-green-900/50 text-green-400 border border-green-500/50'
                        : 'bg-blue-900/50 text-blue-400 border border-blue-500/50'
                    }`}>
                      {loan.status}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400">Due: {loan.dueDate}</span>
                    <span className="text-gray-400">Remaining: <span className="text-white font-semibold text-lg">{loan.remaining} LNT</span></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Compare Loan Options - Full Width */}
          <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 shadow-xl">
            <h3 className="text-2xl font-bold mb-6 text-white">⚖️ Compare Loan Options</h3>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-red-900/20 border border-red-500/50 rounded-2xl p-6 text-center">
                  <div className="text-sm text-red-400 mb-3">Traditional Bank</div>
                  <div className="text-4xl font-bold text-red-400 mb-2">12.5%</div>
                  <div className="text-sm text-gray-500">APR</div>
                </div>
                <div className="bg-gradient-to-br from-qie-blue/20 to-blue-900/20 border border-qie-blue/50 rounded-2xl p-6 text-center">
                  <div className="text-sm text-qie-blue mb-3">QIE Protocol</div>
                  <div className="text-4xl font-bold text-qie-blue mb-2">5.99%</div>
                  <div className="text-sm text-qie-blue/70">APR</div>
                </div>
              </div>
              <div className="text-center p-4 bg-green-900/20 border border-green-500/30 rounded-2xl">
                <div className="text-green-400 font-bold text-2xl">💰 Save up to 66%</div>
                <div className="text-lg text-gray-400">Compared to traditional loans</div>
              </div>
            </div>
          </div>

          {/* Potential Savings - Full Width */}
          <div className="bg-gradient-to-br from-green-900/20 to-blue-900/20 border border-green-500/30 rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold mb-6 text-white">💸 Potential Savings</h3>
            <div className="text-center">
              <div className="text-5xl font-bold text-green-400 mb-4">$47.50</div>
              <div className="text-xl text-gray-300 mb-4">Monthly Savings</div>
              <div className="text-base text-gray-400 mb-6">vs Traditional Loan (25 LNT)</div>
              <div className="inline-flex items-center px-6 py-3 bg-green-900/30 border border-green-500/50 rounded-xl">
                <span className="text-green-400 font-semibold text-lg">🎯 Improve score for better rates</span>
              </div>
            </div>
          </div>

          {/* Quick Actions - Full Width */}
          <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 shadow-xl">
            <h3 className="text-2xl font-bold mb-6 text-white">⚡ Quick Actions</h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 rounded-2xl transition-all duration-300 hover:scale-105 text-left border border-gray-600 hover:border-qie-blue/50 hover:shadow-xl hover:shadow-qie-blue/10">
                <div className="text-3xl mb-3">📊</div>
                <div className="text-base font-bold text-white">View Analytics</div>
                <div className="text-sm text-gray-400">Wallet insights</div>
              </button>
              <button className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 rounded-2xl transition-all duration-300 hover:scale-105 text-left border border-gray-600 hover:border-qie-blue/50 hover:shadow-xl hover:shadow-qie-blue/10">
                <div className="text-3xl mb-3">📈</div>
                <div className="text-base font-bold text-white">Improve Score</div>
                <div className="text-sm text-gray-400">Boost eligibility</div>
              </button>
              <button className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 rounded-2xl transition-all duration-300 hover:scale-105 text-left border border-gray-600 hover:border-qie-blue/50 hover:shadow-xl hover:shadow-qie-blue/10">
                <div className="text-3xl mb-3">💳</div>
                <div className="text-base font-bold text-white">Payment History</div>
                <div className="text-sm text-gray-400">Transaction log</div>
              </button>
              <button className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 rounded-2xl transition-all duration-300 hover:scale-105 text-left border border-gray-600 hover:border-qie-blue/50 hover:shadow-xl hover:shadow-qie-blue/10">
                <div className="text-3xl mb-3">🎯</div>
                <div className="text-base font-bold text-white">Loan Goals</div>
                <div className="text-sm text-gray-400">Set targets</div>
              </button>
            </div>
          </div>

          {/* Interest Rate Preview - Full Width */}
          <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 shadow-xl">
            <h3 className="text-2xl font-bold mb-6 text-white">📈 Interest Rate Preview</h3>
            <div className="space-y-4">
              {Object.values(INTEREST_RATES).map((tier) => (
                <div key={tier.label} className={`p-6 rounded-2xl border transition-all ${
                  MOCK_SCORE >= tier.minScore
                    ? 'bg-qie-blue/10 border-qie-blue/50 shadow-xl shadow-qie-blue/10'
                    : 'bg-gray-700/50 border-gray-600'
                }`}>
                  <div className="flex justify-between items-center">
                    <div>
                      <div className={`font-bold text-xl ${
                        MOCK_SCORE >= tier.minScore ? 'text-qie-blue' : 'text-gray-400'
                      }`}>
                        {tier.label}
                      </div>
                      <div className="text-sm text-gray-400 mt-1">
                        {tier.minScore}+ score required
                      </div>
                    </div>
                    <div className={`text-3xl font-bold ${
                      MOCK_SCORE >= tier.minScore ? 'text-qie-blue' : 'text-gray-500'
                    }`}>
                      {tier.rate}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* What's your loan for? - Full Width */}
          <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 shadow-xl">
            <h3 className="text-2xl font-bold mb-6 text-white">🎯 What's your loan for?</h3>
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
              {LOAN_PURPOSES.map((purpose) => (
                <button
                  key={purpose.id}
                  onClick={() => handlePurposeSelect(purpose.id)}
                  className={`p-6 rounded-2xl transition-all text-center border ${
                    selectedPurpose === purpose.id
                      ? 'bg-qie-blue/20 border-qie-blue text-white shadow-xl shadow-qie-blue/20'
                      : 'bg-gray-700 border-gray-600 hover:border-qie-blue/50 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  <div className="text-3xl mb-3">{purpose.icon}</div>
                  <div className="text-base font-medium">{purpose.label}</div>
                </button>
              ))}
            </div>
            {selectedPurpose && (
              <div className="mt-6 p-4 bg-gray-700 rounded-2xl text-base text-gray-300 border border-gray-600">
                {LOAN_PURPOSES.find(p => p.id === selectedPurpose)?.description}
              </div>
            )}
          </div>

          {/* Help Section - Full Width */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 shadow-xl">
            <h3 className="text-2xl font-bold mb-6 text-white">🆘 Need Help?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="p-6 bg-gray-700/50 hover:bg-gray-600 rounded-2xl transition-all duration-300 hover:scale-105 text-left border border-gray-600 hover:border-qie-blue/50 hover:shadow-xl hover:shadow-qie-blue/10">
                <div className="text-2xl mb-3">📖</div>
                <div className="text-base font-medium text-gray-300">How scoring works</div>
                <div className="text-sm text-gray-500">Learn about our AI</div>
              </button>
              <button className="p-6 bg-gray-700/50 hover:bg-gray-600 rounded-2xl transition-all duration-300 hover:scale-105 text-left border border-gray-600 hover:border-qie-blue/50 hover:shadow-xl hover:shadow-qie-blue/10">
                <div className="text-2xl mb-3">💰</div>
                <div className="text-base font-medium text-gray-300">Terms & conditions</div>
                <div className="text-sm text-gray-500">Legal information</div>
              </button>
              <button className="p-6 bg-gray-700/50 hover:bg-gray-600 rounded-2xl transition-all duration-300 hover:scale-105 text-left border border-gray-600 hover:border-qie-blue/50 hover:shadow-xl hover:shadow-qie-blue/10">
                <div className="text-2xl mb-3">🆘</div>
                <div className="text-base font-medium text-gray-300">Contact support</div>
                <div className="text-sm text-gray-500">Get help 24/7</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoanRequest;
