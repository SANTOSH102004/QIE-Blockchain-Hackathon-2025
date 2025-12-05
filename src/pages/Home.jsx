import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="text-center">
      {/* Hero Section with Gradient Background */}
      <div className="relative mb-12 p-8 rounded-2xl bg-gradient-to-br from-gray-800 via-gray-900 to-black shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-qie-blue/10 to-purple-600/10 rounded-2xl"></div>
        <div className="relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            AI-Powered Micro Loans
          </h1>
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            <span className="px-4 py-2 bg-qie-blue/20 text-qie-blue rounded-full text-sm font-semibold border border-qie-blue/30">
              Gasless
            </span>
            <span className="px-4 py-2 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold border border-green-500/30">
              Instant
            </span>
            <span className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-full text-sm font-semibold border border-purple-500/30">
              Decentralized
            </span>
          </div>
          <p className="text-xl md:text-2xl mb-6 max-w-3xl mx-auto text-gray-300 leading-relaxed">
            Experience the future of lending with our AI-powered micro-loan platform. Get instant loans without gas fees, backed by decentralized technology and smart contract security. Our advanced AI analyzes your wallet history to provide fair and fast credit decisions.
          </p>
          <Link
            to="/wallet"
            className="inline-block bg-gradient-to-r from-qie-blue to-blue-600 hover:from-blue-600 hover:to-qie-blue px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg shadow-qie-blue/25"
          >
            Get Started & Connect Wallet
          </Link>
        </div>
      </div>

      {/* Process Steps */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-8 text-white">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="group bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700 hover:border-qie-blue/50 transition-all duration-300 hover:shadow-lg hover:shadow-qie-blue/10 transform hover:-translate-y-1">
            <div className="text-2xl mb-3 text-qie-blue">1️⃣</div>
            <h3 className="font-semibold mb-2 text-white">Connect Wallet</h3>
            <p className="text-sm text-gray-400">Link your QIE Wallet securely</p>
          </div>
          <div className="group bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700 hover:border-green-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10 transform hover:-translate-y-1">
            <div className="text-2xl mb-3 text-green-400">2️⃣</div>
            <h3 className="font-semibold mb-2 text-white">Request Loan</h3>
            <p className="text-sm text-gray-400">Specify amount and purpose</p>
          </div>
          <div className="group bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700 hover:border-yellow-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/10 transform hover:-translate-y-1">
            <div className="text-2xl mb-3 text-yellow-400">3️⃣</div>
            <h3 className="font-semibold mb-2 text-white">AI Score</h3>
            <p className="text-sm text-gray-400">Instant credit analysis</p>
          </div>
          <div className="group bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 transform hover:-translate-y-1">
            <div className="text-2xl mb-3 text-purple-400">4️⃣</div>
            <h3 className="font-semibold mb-2 text-white">Auto Approval</h3>
            <p className="text-sm text-gray-400">Smart contract execution</p>
          </div>
          <div className="group bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700 hover:border-red-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/10 transform hover:-translate-y-1">
            <div className="text-2xl mb-3 text-red-400">5️⃣</div>
            <h3 className="font-semibold mb-2 text-white">Repay</h3>
            <p className="text-sm text-gray-400">Flexible repayment terms</p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700">
          <div className="text-3xl mb-4">🤖</div>
          <h3 className="text-xl font-semibold mb-3 text-white">AI-Powered Scoring</h3>
          <p className="text-gray-400">Advanced machine learning analyzes wallet behavior for fair credit decisions</p>
        </div>
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700">
          <div className="text-3xl mb-4">⚡</div>
          <h3 className="text-xl font-semibold mb-3 text-white">Gasless Transactions</h3>
          <p className="text-gray-400">No gas fees for borrowers - we cover the costs for a seamless experience</p>
        </div>
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700">
          <div className="text-3xl mb-4">🔒</div>
          <h3 className="text-xl font-semibold mb-3 text-white">Decentralized Security</h3>
          <p className="text-gray-400">Smart contracts ensure transparent, immutable loan agreements</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
