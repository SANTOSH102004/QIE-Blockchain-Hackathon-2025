import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useWallet } from '../hooks/useWallet';
import DIDBadge from '../components/DIDBadge';
import WalletConnectModal from '../components/WalletConnectModal';

const Wallet = () => {
  const { connectWallet, disconnectWallet, isConnected, address, did } = useWallet();
  const [showModal, setShowModal] = useState(false);
  const [connecting, setConnecting] = useState(false);

  const handleConnectWallet = async () => {
    setConnecting(true);
    try {
      await connectWallet();
      setShowModal(false);
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      alert('Failed to connect wallet. Please try again.');
    } finally {
      setConnecting(false);
    }
  };

  const handleDisconnectWallet = () => {
    disconnectWallet();
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">QIE Wallet Connection</h1>
        <p className="text-gray-400">Connect your decentralized identity wallet to access micro-loan services</p>
      </div>

      {!isConnected ? (
        <div className="bg-gray-800 p-8 rounded-xl shadow-lg text-center">
          <div className="text-8xl mb-6">🔐</div>
          <h2 className="text-2xl font-semibold mb-4">Connect Your Wallet</h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            Securely connect your QIE wallet to access personalized loan services,
            track your credit score, and manage your decentralized identity.
          </p>

          <div className="space-y-4">
            <button
              onClick={() => setShowModal(true)}
              disabled={connecting}
              className="w-full bg-qie-blue hover:bg-blue-600 disabled:bg-gray-600 px-8 py-4 rounded-xl text-lg font-semibold transition-colors disabled:cursor-not-allowed inline-flex items-center justify-center gap-3"
            >
              {connecting ? (
                <>
                  <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                  Connecting...
                </>
              ) : (
                <>
                  🔗 Connect QIE Wallet
                </>
              )}
            </button>

            <div className="text-sm text-gray-500">
              <p>Don't have a QIE wallet yet?</p>
              <Link to="/tutorial" className="text-qie-blue hover:underline">Learn how to get started</Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Connection Status */}
          <div className="bg-green-900/20 border border-green-700 p-6 rounded-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <h2 className="text-xl font-semibold text-green-400">Wallet Connected</h2>
            </div>
            <p className="text-green-300 text-sm">Your wallet is securely connected and ready to use.</p>
          </div>

          {/* Wallet Information */}
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-6">Wallet Information</h3>

            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-gray-700/50 rounded-lg">
                <span className="text-gray-300 font-medium">Wallet Address:</span>
                <span className="font-mono text-sm bg-gray-600 px-3 py-1 rounded">
                  {address.slice(0, 6)}...{address.slice(-4)}
                </span>
              </div>

              <div className="flex justify-between items-center p-4 bg-gray-700/50 rounded-lg">
                <span className="text-gray-300 font-medium">DID:</span>
                <DIDBadge did={did} />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-6">Available Actions</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link
                to="/loan-request"
                className="bg-qie-blue hover:bg-blue-600 px-6 py-4 rounded-xl text-center font-semibold transition-colors inline-flex items-center justify-center gap-2"
              >
                🚀 Request a Loan
              </Link>

              <Link
                to="/loan-status"
                className="bg-gray-700 hover:bg-gray-600 px-6 py-4 rounded-xl text-center font-semibold transition-colors inline-flex items-center justify-center gap-2"
              >
                📊 Check Loan Status
              </Link>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-700">
              <button
                onClick={handleDisconnectWallet}
                className="w-full bg-red-600 hover:bg-red-700 px-4 py-3 rounded-lg font-semibold transition-colors"
              >
                Disconnect Wallet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Wallet Connect Modal */}
      <WalletConnectModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onConnect={handleConnectWallet}
        connecting={connecting}
      />
    </div>
  );
};

export default Wallet;
