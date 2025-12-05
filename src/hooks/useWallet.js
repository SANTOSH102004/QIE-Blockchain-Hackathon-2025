import { useState } from 'react';

export const useWallet = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState('');
  const [did, setDid] = useState('');

  const connectWallet = async () => {
    // Placeholder for QIE Wallet SDK integration
    setAddress('0x123...abc');
    setDid('did:key:z6Mki…(truncated)');
    setIsConnected(true);
  };

  const disconnectWallet = () => {
    setIsConnected(false);
    setAddress('');
    setDid('');
  };

  const getDID = () => did;

  return {
    connectWallet,
    disconnectWallet,
    getDID,
    isConnected,
    address
  };
};
