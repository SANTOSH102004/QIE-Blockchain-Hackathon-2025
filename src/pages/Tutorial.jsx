import React from 'react';
import { Link } from 'react-router-dom';

const Tutorial = () => {
  const steps = [
    {
      number: 1,
      title: "Download QIE Wallet",
      description: "Visit the official QIE Wallet website and download the application for your device.",
      details: [
        "Go to qie-wallet.com/download",
        "Choose your platform (iOS, Android, Desktop)",
        "Install the application following the setup wizard"
      ],
      icon: "📱"
    },
    {
      number: 2,
      title: "Create Your Wallet",
      description: "Set up your new QIE wallet with a secure password and backup your recovery phrase.",
      details: [
        "Open the QIE Wallet app",
        "Click 'Create New Wallet'",
        "Set a strong password (at least 8 characters)",
        "Write down your 12-word recovery phrase and store it securely",
        "Verify your recovery phrase"
      ],
      icon: "🔐"
    },
    {
      number: 3,
      title: "Fund Your Wallet",
      description: "Add cryptocurrency to your wallet to use for micro-loans and transactions.",
      details: [
        "Copy your wallet address from the QIE app",
        "Purchase LNT tokens from a supported exchange",
        "Transfer tokens to your QIE wallet address",
        "Wait for confirmation (usually 1-5 minutes)"
      ],
      icon: "💰"
    },
    {
      number: 4,
      title: "Connect to Micro-Loan dApp",
      description: "Link your QIE wallet to our decentralized application to start using micro-loan services.",
      details: [
        "Navigate to this micro-loan dApp",
        "Click 'Connect QIE Wallet' on the wallet page",
        "Approve the connection in your QIE wallet app",
        "Your DID (Decentralized Identity) will be automatically generated"
      ],
      icon: "🔗"
    },
    {
      number: 5,
      title: "Request Your First Loan",
      description: "Apply for your first AI-powered micro-loan with instant approval.",
      details: [
        "Go to 'Request a Loan' page",
        "Fill in loan amount (10-100 LNT) and purpose",
        "Accept the loan terms and conditions",
        "Wait for AI credit scoring (usually instant)",
        "Approve the loan transaction in your wallet"
      ],
      icon: "🚀"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">Getting Started with QIE Wallet</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Follow this step-by-step guide to set up your QIE wallet and start accessing
          gasless, instant micro-loans powered by AI credit scoring.
        </p>
      </div>

      <div className="space-y-8 mb-12">
        {steps.map((step, index) => (
          <div key={step.number} className="bg-gray-800 p-8 rounded-xl shadow-lg">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-qie-blue rounded-full flex items-center justify-center text-2xl">
                  {step.icon}
                </div>
              </div>
              <div className="flex-grow">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-2xl font-bold text-qie-blue">Step {step.number}</span>
                  <h3 className="text-2xl font-semibold">{step.title}</h3>
                </div>
                <p className="text-gray-300 mb-6 text-lg">{step.description}</p>
                <ul className="space-y-2">
                  {step.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-start gap-3">
                      <span className="text-qie-blue mt-1">•</span>
                      <span className="text-gray-300">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Important Notes */}
      <div className="bg-yellow-900/20 border border-yellow-700 p-8 rounded-xl mb-8">
        <h3 className="text-xl font-semibold text-yellow-400 mb-4">⚠️ Important Security Notes</h3>
        <ul className="space-y-3 text-gray-300">
          <li className="flex items-start gap-3">
            <span className="text-yellow-400 mt-1">🔑</span>
            <span><strong>Never share your recovery phrase:</strong> Store it offline in a secure location. Anyone with your recovery phrase can access your funds.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-yellow-400 mt-1">🔒</span>
            <span><strong>Use strong passwords:</strong> Create unique, complex passwords for your wallet and never reuse them.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-yellow-400 mt-1">📱</span>
            <span><strong>Keep your app updated:</strong> Regular updates ensure you have the latest security features and bug fixes.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-yellow-400 mt-1">🔍</span>
            <span><strong>Verify URLs:</strong> Always ensure you're on the official QIE Wallet website and our legitimate dApp.</span>
          </li>
        </ul>
      </div>

      {/* FAQ Section */}
      <div className="bg-gray-800 p-8 rounded-xl shadow-lg mb-8">
        <h3 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h3>
        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-medium text-qie-blue mb-2">What is a DID (Decentralized Identity)?</h4>
            <p className="text-gray-300">A DID is your unique digital identity on the blockchain. It's automatically created when you connect your QIE wallet and allows you to prove ownership of your identity without revealing personal information.</p>
          </div>
          <div>
            <h4 className="text-lg font-medium text-qie-blue mb-2">Are transactions gas-free?</h4>
            <p className="text-gray-300">Yes! Our micro-loan service uses gasless transactions, meaning you don't pay network fees for loan applications, approvals, or repayments. The platform covers all gas costs.</p>
          </div>
          <div>
            <h4 className="text-lg font-medium text-qie-blue mb-2">How does AI credit scoring work?</h4>
            <p className="text-gray-300">Our AI analyzes your wallet's transaction history, activity patterns, and liquidity to generate a trust score. This enables instant loan approvals without traditional credit checks.</p>
          </div>
          <div>
            <h4 className="text-lg font-medium text-qie-blue mb-2">What if I lose my recovery phrase?</h4>
            <p className="text-gray-300">Unfortunately, if you lose your recovery phrase, there's no way to recover your funds. Always store it securely offline and never share it with anyone.</p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center bg-gradient-to-r from-qie-blue to-blue-600 p-8 rounded-xl">
        <h3 className="text-2xl font-semibold mb-4">Ready to Get Started?</h3>
        <p className="text-lg mb-6">Follow the steps above to set up your QIE wallet and unlock access to decentralized micro-loans.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/wallet"
            className="bg-white text-qie-blue px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Connect Wallet Now
          </Link>
          <Link
            to="/download"
            className="bg-gray-800 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
          >
            Download QIE Wallet
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Tutorial;
