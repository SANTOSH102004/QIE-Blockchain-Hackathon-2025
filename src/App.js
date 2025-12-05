import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Wallet from './pages/Wallet';
import Tutorial from './pages/Tutorial';
import Download from './pages/Download';
import LoanRequest from './pages/LoanRequest';
import LoanStatus from './pages/LoanStatus';
import Repay from './pages/Repay';
import Admin from './pages/Admin';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/loan-request" element={<LoanRequest />} />
            <Route path="/loan-status" element={<LoanStatus />} /><Route path="/tutorial" element={<Tutorial />} />

            <Route path="/repay" element={<Repay />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
