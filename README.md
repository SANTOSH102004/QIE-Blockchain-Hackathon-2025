# 🤖 AI-Powered Micro-Loan dApp

A decentralized application (dApp) that provides instant micro-loans using AI-powered credit scoring and blockchain technology. Built with React, Node.js, and smart contracts for a seamless lending experience.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18.2.0-blue.svg)
![Node.js](https://img.shields.io/badge/Node.js-16+-green.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 🌟 Features

### 💰 Smart Loan System
- **AI-Powered Credit Scoring**: Instant credit assessment using machine learning algorithms
- **Micro-Loans**: Flexible loan amounts from 10-100 LNT tokens
- **Gasless Transactions**: No gas fees for loan operations
- **Instant Approval**: Get loan decisions in under 3 seconds

### 🔐 Blockchain Integration
- **Smart Contracts**: Secure loan agreements on blockchain
- **Wallet Integration**: Support for MetaMask and other Web3 wallets
- **Decentralized Identity**: DID-based user verification
- **Oracle Integration**: Real-time data feeds for risk assessment

### 📊 Advanced Analytics
- **Real-time Scoring**: Live credit score calculation
- **Risk Assessment**: Multi-factor risk analysis
- **Loan Calculator**: Interactive payment projections
- **Performance Metrics**: Platform statistics and analytics

### 🎨 Modern UI/UX
- **Responsive Design**: Optimized for all screen sizes (including 2560px+ displays)
- **Dark Theme**: Modern dark interface with gradient accents
- **Interactive Elements**: Smooth animations and hover effects
- **Accessibility**: WCAG compliant design

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and concurrent features
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Web3.js/Ethers.js** - Blockchain interaction
- **Framer Motion** - Smooth animations

### Backend
- **Node.js** - Runtime environment
- **Express.js** - RESTful API framework
- **MongoDB** - NoSQL database
- **JWT** - Authentication tokens
- **AI/ML Libraries** - Credit scoring algorithms

### Blockchain
- **Solidity** - Smart contract language
- **Hardhat/Truffle** - Development framework
- **OpenZeppelin** - Secure contract libraries
- **Chainlink** - Oracle services

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Git
- MetaMask or compatible Web3 wallet

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ai-micro-loan-dapp.git
   cd ai-micro-loan-dapp
   ```

2. **Install Frontend Dependencies**
   ```bash
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Start Development Servers**

   **Terminal 1 - Frontend:**
   ```bash
   npm start
   ```
   Frontend will run on http://localhost:3000

   **Terminal 2 - Backend:**
   ```bash
   cd backend
   npm start
   ```
   Backend API will run on http://localhost:5000

5. **Build for Production**
   ```bash
   npm run build
   ```

### Environment Variables

Create a `.env` file in the backend directory:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/micro-loan-dapp
JWT_SECRET=your-secret-key
INFURA_PROJECT_ID=your-infura-project-id
PRIVATE_KEY=your-wallet-private-key
```

## 🏗️ Project Structure

```
ai-powered-micro-loan-dapp/
├── src/                    # React Frontend
│   ├── components/         # Reusable UI components
│   │   ├── LoanForm.jsx    # Loan application form
│   │   ├── ScoreCard.jsx   # Credit score display
│   │   └── WalletConnectModal.jsx
│   ├── pages/             # Route-based pages
│   │   ├── Home.jsx       # Landing page
│   │   ├── LoanRequest.jsx # Main loan application
│   │   └── Wallet.jsx     # Wallet management
│   ├── hooks/             # Custom React hooks
│   │   ├── useWallet.js   # Wallet connection hook
│   │   └── useLoanContract.js
│   └── utils/             # Utility functions
│       ├── constants.js   # App constants
│       └── format.js      # Formatting utilities
├── backend/               # Node.js API Server
│   ├── server.js          # Express server
│   ├── package.json       # Backend dependencies
│   └── README.md          # Backend documentation
├── public/                # Static assets
├── qie-blockchain-platform/  # Legacy platform files
└── README.md             # This file
```

## 📱 Usage

1. **Connect Wallet**: Click "Connect Wallet" to link your Web3 wallet
2. **Request Loan**: Navigate to Loan Request page and fill out the form
3. **AI Scoring**: System analyzes your wallet activity and credit history
4. **Loan Approval**: Receive instant decision with terms
5. **Repayment**: Manage loans and make payments through the dApp

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow ESLint configuration
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋 Support

- **Documentation**: Check our [Wiki](https://github.com/yourusername/ai-micro-loan-dapp/wiki)
- **Issues**: Report bugs on [GitHub Issues](https://github.com/yourusername/ai-micro-loan-dapp/issues)
- **Discussions**: Join our [GitHub Discussions](https://github.com/yourusername/ai-micro-loan-dapp/discussions)

## 🔮 Roadmap

- [ ] Mobile app development
- [ ] Multi-chain support (Polygon, Arbitrum)
- [ ] Advanced AI models for better scoring
- [ ] DeFi integration (yield farming, staking)
- [ ] NFT collateral support
- [ ] Cross-chain bridge integration

---

**Built with ❤️ for the decentralized future**
=======
## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Git

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ai-micro-loan-dapp.git
   cd ai-micro-loan-dapp
   ```

2. **Install Frontend Dependencies**
   ```bash
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Start Development Servers**

   **Terminal 1 - Frontend:**
   ```bash
   npm start
   ```
   Frontend will run on http://localhost:3000

   **Terminal 2 - Backend:**
   ```bash
   cd backend
   npm start
   ```
   Backend API will run on http://localhost:5000

5. **Build for Production**
   ```bash
   npm run build
   ```

### Environment Variables

Create a `.env` file in the backend directory:
```env
PORT=5000
NODE_ENV=development
# Add other environment variables as needed
```

## 🏗️ Project Structure

```
ai-powered-micro-loan-dapp/
├── src/                    # React Frontend
│   ├── components/         # Reusable UI components
│   ├── pages/             # Route-based pages
│   ├── hooks/             # Custom React hooks
│   └── utils/             # Utility functions
├── backend/               # Node.js API Server
│   ├── server.js          # Express server
│   ├── package.json       # Backend dependencies
│   └── README.md          # Backend documentation
├── public/                # Static assets
├── qie-blockchain-platform/  # Legacy platform files
└── README.md             # This file
```
