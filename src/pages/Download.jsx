import React from 'react';
import { Link } from 'react-router-dom';

const Download = () => {
  const platforms = [
    {
      name: "iOS",
      icon: "📱",
      description: "Download for iPhone and iPad",
      requirements: "iOS 13.0 or later",
      downloadUrl: "#", // Placeholder - would be actual App Store link
      store: "App Store",
      color: "bg-blue-600"
    },
    {
      name: "Android",
      icon: "🤖",
      description: "Download for Android devices",
      requirements: "Android 8.0 or later",
      downloadUrl: "#", // Placeholder - would be actual Google Play link
      store: "Google Play",
      color: "bg-green-600"
    },
    {
      name: "macOS",
      icon: "💻",
      description: "Download for Mac computers",
      requirements: "macOS 10.15 or later",
      downloadUrl: "#", // Placeholder - would be actual download link
      store: "Direct Download",
      color: "bg-gray-600"
    },
    {
      name: "Windows",
      icon: "🖥️",
      description: "Download for Windows computers",
      requirements: "Windows 10 or later",
      downloadUrl: "#", // Placeholder - would be actual download link
      store: "Direct Download",
      color: "bg-blue-700"
    },
    {
      name: "Linux",
      icon: "🐧",
      description: "Download for Linux systems",
      requirements: "Ubuntu 18.04+, Fedora 30+, or similar",
      downloadUrl: "#", // Placeholder - would be actual download link
      store: "Direct Download",
      color: "bg-orange-600"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="w-24 h-24 bg-qie-blue rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
          📱
        </div>
        <h1 className="text-5xl font-bold mb-4">Download QIE Wallet</h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Get started with decentralized finance. Download QIE Wallet for your device
          and unlock access to gasless micro-loans, secure transactions, and AI-powered credit scoring.
        </p>
      </div>

      {/* Platform Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {platforms.map((platform, index) => (
          <div key={platform.name} className="bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-center mb-4">
              <div className={`w-16 h-16 ${platform.color} rounded-full flex items-center justify-center text-2xl mx-auto mb-4`}>
                {platform.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{platform.name}</h3>
              <p className="text-gray-400 mb-4">{platform.description}</p>
              <div className="text-sm text-gray-500 mb-4">
                <strong>Requirements:</strong> {platform.requirements}
              </div>
            </div>
            <button
              className="w-full bg-qie-blue hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              onClick={() => window.open(platform.downloadUrl, '_blank')}
            >
              Download from {platform.store}
            </button>
          </div>
        ))}
      </div>

      {/* Features Section */}
      <div className="bg-gray-800 p-8 rounded-xl shadow-lg mb-8">
        <h2 className="text-3xl font-semibold mb-6 text-center">Why Choose QIE Wallet?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold mb-2">Secure & Private</h3>
            <p className="text-gray-400">Your keys, your crypto. Full control over your digital assets with advanced security features.</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-2">Gasless Transactions</h3>
            <p className="text-gray-400">No network fees for micro-loans and many transactions. Save on every interaction.</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold mb-2">AI Credit Scoring</h3>
            <p className="text-gray-400">Get instant loan approvals based on your wallet activity and transaction history.</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">🆔</div>
            <h3 className="text-xl font-semibold mb-2">Decentralized Identity</h3>
            <p className="text-gray-400">Own your digital identity with DIDs. Prove who you are without revealing personal data.</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">🌐</div>
            <h3 className="text-xl font-semibold mb-2">Cross-Platform</h3>
            <p className="text-gray-400">Available on all major platforms. Sync your wallet across all your devices.</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-2">Multi-Asset Support</h3>
            <p className="text-gray-400">Store and manage various cryptocurrencies including LNT tokens for micro-loans.</p>
          </div>
        </div>
      </div>

      {/* Installation Guide */}
      <div className="bg-gray-800 p-8 rounded-xl shadow-lg mb-8">
        <h2 className="text-3xl font-semibold mb-6 text-center">Quick Installation Guide</h2>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="bg-qie-blue text-white rounded-full w-8 h-8 flex items-center justify-center font-semibold flex-shrink-0">1</div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Download the App</h3>
              <p className="text-gray-400">Click the download button for your platform above and follow the installation prompts.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="bg-qie-blue text-white rounded-full w-8 h-8 flex items-center justify-center font-semibold flex-shrink-0">2</div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Create Your Wallet</h3>
              <p className="text-gray-400">Open the app and choose "Create New Wallet". Set a strong password and securely store your recovery phrase.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="bg-qie-blue text-white rounded-full w-8 h-8 flex items-center justify-center font-semibold flex-shrink-0">3</div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Fund Your Wallet</h3>
              <p className="text-gray-400">Add LNT tokens or other cryptocurrencies to start using micro-loan services.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="bg-qie-blue text-white rounded-full w-8 h-8 flex items-center justify-center font-semibold flex-shrink-0">4</div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Connect to dApps</h3>
              <p className="text-gray-400">Connect your wallet to decentralized applications like our micro-loan platform.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Security Notice */}
      <div className="bg-yellow-900/20 border border-yellow-700 p-6 rounded-xl mb-8">
        <h3 className="text-xl font-semibold text-yellow-400 mb-4">🛡️ Security First</h3>
        <ul className="space-y-2 text-gray-300">
          <li>• Always download from official sources only</li>
          <li>• Never share your recovery phrase with anyone</li>
          <li>• Enable biometric authentication when available</li>
          <li>• Keep your app and device updated</li>
          <li>• Use strong, unique passwords</li>
        </ul>
      </div>

      {/* Call to Action */}
      <div className="text-center bg-gradient-to-r from-qie-blue to-blue-600 p-8 rounded-xl">
        <h3 className="text-2xl font-semibold mb-4">Ready to Get Started?</h3>
        <p className="text-lg mb-6">Download QIE Wallet today and join the future of decentralized finance.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/tutorial"
            className="bg-white text-qie-blue px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            View Setup Tutorial
          </Link>
          <Link
            to="/wallet"
            className="bg-gray-800 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
          >
            Connect Existing Wallet
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Download;
