import React from 'react';

const ScoreCard = ({ score, riskLevel, stats, approved, onApply }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return { text: 'text-green-400', bg: 'from-green-500 to-green-600', border: 'border-green-500' };
    if (score >= 65) return { text: 'text-blue-400', bg: 'from-blue-500 to-blue-600', border: 'border-blue-500' };
    if (score >= 50) return { text: 'text-yellow-400', bg: 'from-yellow-500 to-orange-500', border: 'border-yellow-500' };
    return { text: 'text-red-400', bg: 'from-red-500 to-red-600', border: 'border-red-500' };
  };

  const getRiskLevelInfo = (riskLevel) => {
    switch (riskLevel) {
      case 'low': return { label: 'Low Risk', color: 'text-green-400', icon: '🛡️', bg: 'bg-green-900/20', border: 'border-green-500/50' };
      case 'medium': return { label: 'Medium Risk', color: 'text-yellow-400', icon: '⚠️', bg: 'bg-yellow-900/20', border: 'border-yellow-500/50' };
      case 'high': return { label: 'High Risk', color: 'text-red-400', icon: '🚨', bg: 'bg-red-900/20', border: 'border-red-500/50' };
      default: return { label: 'Unknown', color: 'text-gray-400', icon: '❓', bg: 'bg-gray-900/20', border: 'border-gray-500/50' };
    }
  };

  const scoreColors = getScoreColor(score);
  const riskInfo = getRiskLevelInfo(riskLevel);

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 65) return 'Good';
    if (score >= 50) return 'Fair';
    return 'Poor';
  };

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 shadow-2xl text-center">
      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-qie-blue to-blue-600 rounded-full mb-4">
          <span className="text-2xl">🎯</span>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Your Trust Score</h2>
        <p className="text-gray-400">AI-powered credit assessment</p>
      </div>

      {/* Score Display */}
      <div className="mb-8">
        <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-r ${scoreColors.bg} mb-4 shadow-lg`}>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">{score}</div>
            <div className="text-sm text-white/80">/100</div>
          </div>
        </div>
        <div className={`text-xl font-bold ${scoreColors.text} mb-2`}>
          {getScoreLabel(score)} Score
        </div>
        <div className="w-full bg-gray-700 rounded-full h-3 mb-4">
          <div
            className={`h-3 rounded-full bg-gradient-to-r ${scoreColors.bg} transition-all duration-1000`}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>

      {/* Risk Level */}
      <div className={`p-4 rounded-xl ${riskInfo.bg} ${riskInfo.border} border mb-6`}>
        <div className="flex items-center justify-center mb-2">
          <span className="text-2xl mr-2">{riskInfo.icon}</span>
          <span className={`font-bold text-lg ${riskInfo.color}`}>{riskInfo.label}</span>
        </div>
        <p className="text-sm text-gray-300">Based on your wallet activity and transaction history</p>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-700/50 rounded-lg p-4">
            <div className="text-2xl mb-1">📅</div>
            <div className="text-sm text-gray-400">Wallet Age</div>
            <div className="text-lg font-semibold text-white">{stats.walletAge || 'N/A'} days</div>
          </div>
          <div className="bg-gray-700/50 rounded-lg p-4">
            <div className="text-2xl mb-1">🔄</div>
            <div className="text-sm text-gray-400">Transactions</div>
            <div className="text-lg font-semibold text-white">{stats.totalTransactions || 'N/A'}</div>
          </div>
          <div className="bg-gray-700/50 rounded-lg p-4">
            <div className="text-2xl mb-1">💧</div>
            <div className="text-sm text-gray-400">Liquidity</div>
            <div className="text-lg font-semibold text-white">{stats.liquidityScore || 'N/A'}</div>
          </div>
        </div>
      )}

      {/* Action Button */}
      <div className="space-y-4">
        {approved ? (
          <button
            onClick={onApply}
            className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-800"
          >
            ✅ Apply Loan On-chain
          </button>
        ) : (
          <div className="bg-red-900/20 border border-red-500/50 rounded-xl p-4">
            <div className="text-red-400 font-semibold mb-2 flex items-center justify-center">
              <span className="mr-2">❌</span>
              Score Too Low
            </div>
            <p className="text-sm text-gray-300">Try again later or improve your wallet activity</p>
          </div>
        )}

        {/* Additional Info */}
        <div className="text-center">
          <p className="text-xs text-gray-500">
            🔒 Secured by smart contracts • ⚡ Gasless transactions • 🤖 AI-powered
          </p>
        </div>
      </div>
    </div>
  );
};

export default ScoreCard;
