import React, { useState } from 'react';
import type { Transaction } from '../types';
import { ACCOUNT_TYPES } from '../utils/accountingUtils';
import { Filter, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { colors } from '../utils/colors';

interface FilterPanelProps {
  transactions: Transaction[];
  onFilterChange: (filtered: Transaction[]) => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({ transactions, onFilterChange }) => {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<string>('');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');

  const applyFilters = () => {
    let filtered = [...transactions];

    if (selectedAccount) {
      filtered = filtered.filter(t => t.account === selectedAccount);
    }

    if (startDate) {
      const start = new Date(startDate);
      filtered = filtered.filter(t => new Date(t.date) >= start);
    }

    if (endDate) {
      const end = new Date(endDate);
      filtered = filtered.filter(t => new Date(t.date) <= end);
    }

    onFilterChange(filtered);
  };

  const clearFilters = () => {
    setSelectedAccount('');
    setStartDate('');
    setEndDate('');
    onFilterChange(transactions);
  };

  const hasActiveFilters = selectedAccount || startDate || endDate;

  return (
    <div className={`rounded-xl shadow-lg p-6 mb-6 ${colors[theme].bg.card}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-3 font-semibold transition mb-4 cursor-pointer ${colors[theme].text.primary}`}
      >
        <Filter size={20} className="text-blue-400" />
        Filters {hasActiveFilters && <span className="bg-linear-to-r from-blue-500 to-indigo-600 text-white text-xs px-3 py-1 rounded-full font-bold">Active</span>}
      </button>

      {isOpen && (
        <div className={`space-y-4 pt-4 border-t ${colors[theme].border.primary}`}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className={`block text-sm font-semibold mb-2 ${colors[theme].text.secondary}`}>Account</label>
              <select
                value={selectedAccount}
                onChange={e => setSelectedAccount(e.target.value)}
                className={`w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${colors[theme].bg.input} border ${colors[theme].border.primary}`}
              >
                <option value="">All Accounts</option>
                {Object.keys(ACCOUNT_TYPES).map(account => (
                  <option key={account} value={account}>
                    {account}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={`block text-sm font-semibold mb-2 ${colors[theme].text.secondary}`}>Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
                className={`w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer transition ${colors[theme].bg.input} border ${colors[theme].border.primary}`}
              />
            </div>

            <div>
              <label className={`block text-sm font-semibold mb-2 ${colors[theme].text.secondary}`}>End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
                className={`w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer transition ${colors[theme].bg.input} border ${colors[theme].border.primary}`}
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={applyFilters}
              className={`flex-1 font-semibold py-2 px-4 rounded-lg transition cursor-pointer shadow-lg ${colors[theme].button.primary}`}
            >
              Apply Filters
            </button>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className={`flex items-center gap-2 font-semibold py-2 px-4 rounded-lg transition cursor-pointer ${colors[theme].button.secondary}`}
              >
                <X size={16} />
                Clear
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
