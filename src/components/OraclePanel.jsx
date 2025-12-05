import React, { useState, useEffect } from 'react';
import { useOracleContract } from '../hooks/useOracleContract';

const OraclePanel = () => {
  const { getPrice, updatePrice } = useOracleContract();
  const [currentPrice, setCurrentPrice] = useState(0);
  const [newPrice, setNewPrice] = useState('');
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchCurrentPrice();
  }, []);

  const fetchCurrentPrice = async () => {
    setLoading(true);
    try {
      const price = await getPrice();
      setCurrentPrice(price || 100); // Fallback to 100 if no price
    } catch (error) {
      console.error('Error fetching price:', error);
      setCurrentPrice(100); // Fallback
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePrice = async () => {
    if (!newPrice || isNaN(newPrice) || parseFloat(newPrice) <= 0) {
      alert('Please enter a valid price greater than 0');
      return;
    }

    setUpdating(true);
    try {
      await updatePrice(parseFloat(newPrice));
      setCurrentPrice(parseFloat(newPrice));
      setNewPrice('');
      alert('Oracle price updated successfully!');
    } catch (error) {
      console.error('Error updating price:', error);
      alert('Failed to update oracle price');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold">Oracle Price Management</h3>
        <button
          onClick={fetchCurrentPrice}
          disabled={loading}
          className="bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded-lg text-sm transition-colors disabled:opacity-50"
          title="Refresh Price"
        >
          {loading ? '⏳' : '🔄'}
        </button>
      </div>

      <div className="space-y-4">
        <div className="bg-gray-700/50 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Current Oracle Price:</span>
            <span className="text-2xl font-bold text-qie-blue">
              {loading ? '...' : `$${currentPrice.toFixed(2)}`}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-300">
            New Price (USD)
          </label>
          <input
            type="number"
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-qie-blue focus:outline-none"
            placeholder="Enter new price..."
            min="0"
            step="0.01"
          />
        </div>

        <button
          onClick={handleUpdatePrice}
          disabled={updating || !newPrice}
          className="w-full bg-qie-blue hover:bg-blue-600 disabled:bg-gray-600 px-4 py-3 rounded-lg font-semibold transition-colors disabled:cursor-not-allowed"
        >
          {updating ? '⏳ Updating...' : '💰 Update Oracle Price'}
        </button>

        <div className="text-xs text-gray-400 mt-4">
          <p>⚠️ Warning: Updating the oracle price will affect all loan calculations and valuations across the platform.</p>
        </div>
      </div>
    </div>
  );
};

export default OraclePanel;
