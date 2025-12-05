import React from 'react';

const WalletConnectModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-gray-800 p-6 rounded-lg">
        <h2 className="text-xl mb-4">Connect your QIE Wallet</h2>
        <button className="bg-qie-blue px-4 py-2 rounded w-full">Connect Wallet Now</button>
        <button onClick={onClose} className="mt-4 text-gray-400">Close</button>
      </div>
    </div>
  );
};

export default WalletConnectModal;
