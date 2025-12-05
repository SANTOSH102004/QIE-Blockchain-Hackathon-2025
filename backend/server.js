const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { ethers } = require('ethers');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// AI Scoring Engine
class AIScoringEngine {
  constructor() {
    this.provider = new ethers.providers.JsonRpcProvider(process.env.RPC_URL || 'https://sepolia.infura.io/v3/YOUR_INFURA_KEY');
  }

  // Analyze wallet transaction history
  async analyzeWalletHistory(walletAddress) {
    try {
      // Get wallet balance
      const balance = await this.provider.getBalance(walletAddress);
      const balanceInEth = ethers.utils.formatEther(balance);

      // Get transaction count
      const txCount = await this.provider.getTransactionCount(walletAddress);

      // Get current block number
      const currentBlock = await this.provider.getBlockNumber();

      // Calculate wallet age (simplified - would need more complex analysis in production)
      const walletAge = Math.floor(Math.random() * 365) + 30; // Mock data for demo

      // Analyze transaction patterns (simplified scoring)
      const activityScore = Math.min(txCount / 10, 1) * 100; // 0-100 based on tx count
      const balanceScore = Math.min(parseFloat(balanceInEth) / 1, 1) * 100; // 0-100 based on ETH balance

      return {
        walletAge,
        transactionCount: txCount,
        balance: parseFloat(balanceInEth),
        activityScore: Math.round(activityScore),
        balanceScore: Math.round(balanceScore),
        currentBlock
      };
    } catch (error) {
      console.error('Error analyzing wallet:', error);
      throw new Error('Failed to analyze wallet');
    }
  }

  // Calculate AI credit score
  calculateCreditScore(walletData, loanAmount) {
    const { walletAge, transactionCount, balance, activityScore, balanceScore } = walletData;

    // Weighted scoring algorithm
    const weights = {
      walletAge: 0.2,      // 20% - experience factor
      activity: 0.3,       // 30% - transaction activity
      balance: 0.25,       // 25% - liquidity
      loanRatio: 0.25      // 25% - loan amount vs balance ratio
    };

    // Age score (older wallets = more trustworthy)
    const ageScore = Math.min(walletAge / 365, 1) * 100;

    // Activity score (more transactions = more trustworthy)
    const finalActivityScore = activityScore;

    // Balance score (higher balance = more trustworthy)
    const finalBalanceScore = balanceScore;

    // Loan-to-balance ratio score (lower ratio = better)
    const loanRatio = loanAmount / (balance * 2000); // Assuming 1 ETH = ~$2000
    const loanRatioScore = Math.max(0, 100 - (loanRatio * 100));

    // Calculate weighted score
    const creditScore = Math.round(
      (ageScore * weights.walletAge) +
      (finalActivityScore * weights.activity) +
      (finalBalanceScore * weights.balance) +
      (loanRatioScore * weights.loanRatio)
    );

    // Determine risk level
    let riskLevel, liquidity, activity;

    if (creditScore >= 80) {
      riskLevel = 'Low';
      liquidity = 'Excellent';
      activity = 'High';
    } else if (creditScore >= 60) {
      riskLevel = 'Medium';
      liquidity = 'Good';
      activity = 'Moderate';
    } else if (creditScore >= 40) {
      riskLevel = 'High';
      liquidity = 'Fair';
      activity = 'Low';
    } else {
      riskLevel = 'Very High';
      liquidity = 'Poor';
      activity = 'Very Low';
    }

    return {
      score: Math.max(0, Math.min(100, creditScore)), // Clamp between 0-100
      riskLevel,
      stats: {
        walletAge,
        liquidity,
        activity,
        transactionCount,
        balance: balance.toFixed(4),
        loanRatio: (loanRatio * 100).toFixed(1) + '%'
      }
    };
  }
}

// Initialize AI Scoring Engine
const scoringEngine = new AIScoringEngine();

// API Routes
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'AI Credit Scoring Backend'
  });
});

// AI Scoring endpoint
app.post('/api/request-loan', async (req, res) => {
  try {
    const { wallet, amount } = req.body;

    // Validate input
    if (!wallet || !amount) {
      return res.status(400).json({
        error: 'Missing required fields: wallet and amount'
      });
    }

    // Validate wallet address
    if (!ethers.utils.isAddress(wallet)) {
      return res.status(400).json({
        error: 'Invalid wallet address format'
      });
    }

    // Validate loan amount
    const loanAmount = parseFloat(amount);
    if (isNaN(loanAmount) || loanAmount < 10 || loanAmount > 100) {
      return res.status(400).json({
        error: 'Loan amount must be between 10 and 100 LNT'
      });
    }

    console.log(`Processing loan request for wallet: ${wallet}, amount: ${loanAmount} LNT`);

    // Analyze wallet
    const walletData = await scoringEngine.analyzeWalletHistory(wallet);

    // Calculate credit score
    const result = scoringEngine.calculateCreditScore(walletData, loanAmount);

    // Simulate processing delay for realistic UX
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 3000));

    console.log(`Credit score calculated: ${result.score} (${result.riskLevel} risk)`);

    res.json({
      score: result.score,
      riskLevel: result.riskLevel,
      stats: result.stats,
      approved: result.score >= 50, // Auto-approve if score >= 50
      processingTime: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error processing loan request:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to process loan request'
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: `Route ${req.originalUrl} not found`
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 AI Scoring Backend running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🎯 Scoring endpoint: http://localhost:${PORT}/api/request-loan`);
});

module.exports = app;
