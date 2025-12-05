import React from 'react';
import { Link } from 'react-router-dom';
import DIDBadge from './DIDBadge';

const Navbar = () => {
  // Placeholder for wallet connection state
  const isConnected = false; // Replace with actual state
  const walletAddress = '0x123...abc'; // Replace with actual address

  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-xl font-bold">AI Micro Loans</div>
        <div className="flex space-x-4">
          <Link to="/" className="hover:text-qie-blue">Home</Link>
          <Link to="/loan-request" className="hover:text-qie-blue">Loan Request</Link>
          <Link to="/loan-status" className="hover:text-qie-blue">My Loan Status</Link>
          <Link to="/admin" className="hover:text-qie-blue">Admin</Link>
        </div>
        <div className="flex items-center space-x-4">
          {isConnected ? (
            <>
              <span>{walletAddress}</span>
              <DIDBadge />
            </>
          ) : (
            <button className="bg-qie-blue px-4 py-2 rounded">Connect Wallet</button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
