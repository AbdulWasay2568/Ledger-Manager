import React, { useState } from 'react';
import type { LedgerData } from '../types';
import { formatCurrency, formatDate } from '../utils/accountingUtils';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { colors } from '../utils/colors';

interface LedgerDisplayProps {
  ledgers: LedgerData;
}

export const LedgerDisplay: React.FC<LedgerDisplayProps> = ({ ledgers }) => {
  const { theme } = useTheme();
  const [expandedAccounts, setExpandedAccounts] = useState<Set<string>>(new Set());

  const toggleAccount = (accountName: string) => {
    const newExpanded = new Set(expandedAccounts);
    if (newExpanded.has(accountName)) {
      newExpanded.delete(accountName);
    } else {
      newExpanded.add(accountName);
    }
    setExpandedAccounts(newExpanded);
  };

  const accountsToDisplay = ledgers;

  const accountNames = Object.keys(accountsToDisplay);

  if (accountNames.length === 0) {
    return (
      <div className={`rounded-xl shadow-lg p-8 border ${colors[theme].bg.card} ${colors[theme].border.primary}`}>
        <h2 className={`text-2xl font-bold mb-4 ${colors[theme].text.primary}`}>Ledgers</h2>
        <p className={colors[theme].text.tertiary}>No transactions yet. Add a transaction to see ledgers.</p>
      </div>
    );
  }

  return (
    <div className={`rounded-xl shadow-lg p-8 mb-6 border ${colors[theme].bg.card} ${colors[theme].border.primary}`}>
      <h2 className={`text-2xl font-bold mb-6 ${colors[theme].text.primary}`}>Ledgers</h2>

      <div className="space-y-4">
        {accountNames.map(accountName => {
          const entries = accountsToDisplay[accountName];
          const isExpanded = expandedAccounts.has(accountName);
          const lastEntry = entries[entries.length - 1];
          const balance = lastEntry?.balance || 0;

          return (
            <div key={accountName} className={`border rounded-lg overflow-hidden ${colors[theme].bg.secondary} ${colors[theme].border.primary}`}>
              <button
                onClick={() => toggleAccount(accountName)}
                className={`w-full px-4 py-3 ${colors[theme].bg.tertiary} hover:${colors[theme].bg.card} flex items-center justify-between font-semibold transition cursor-pointer ${colors[theme].text.primary}`}
              >
                <div className="flex items-center gap-3">
                  {isExpanded ? <ChevronUp size={20} className="text-blue-400" /> : <ChevronDown size={20} className="text-blue-400" />}
                  <span>{accountName}</span>
                </div>
                <div className={`text-lg font-bold ${balance < 0 ? 'text-red-400' : 'text-green-400'}`}>
                  {formatCurrency(balance)}
                </div>
              </button>

              {isExpanded && (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className={`border-b ${colors[theme].border.primary}`}>
                      <tr className={theme === 'dark' ? 'bg-linear-to-r from-blue-600/30 to-indigo-600/30' : 'bg-white'}>
                        <th className={`px-4 py-3 text-left text-sm font-semibold ${colors[theme].text.primary}`}>Date</th>
                        <th className={`px-4 py-3 text-left text-sm font-semibold ${colors[theme].text.primary}`}>Description</th>
                        <th className={`px-4 py-3 text-right text-sm font-semibold ${colors[theme].text.primary}`}>Debit</th>
                        <th className={`px-4 py-3 text-right text-sm font-semibold ${colors[theme].text.primary}`}>Credit</th>
                        <th className={`px-4 py-3 text-right text-sm font-semibold ${colors[theme].text.primary}`}>Balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {entries.map((entry, idx) => (
                        <tr key={idx} className={`${idx % 2 === 0 ? colors[theme].bg.secondary : colors[theme].bg.primary}`}>
                          <td className={`px-4 py-3 text-sm ${colors[theme].text.secondary}`}>{formatDate(entry.date)}</td>
                          <td className={`px-4 py-3 text-sm ${colors[theme].text.secondary}`}>{entry.description}</td>
                          <td className={`px-4 py-3 text-right text-sm ${colors[theme].text.secondary}`}>
                            {entry.debit > 0 ? formatCurrency(entry.debit) : '-'}
                          </td>
                          <td className={`px-4 py-3 text-right text-sm ${colors[theme].text.secondary}`}>
                            {entry.credit > 0 ? formatCurrency(entry.credit) : '-'}
                          </td>
                          <td className={`px-4 py-3 text-right text-sm font-semibold ${entry.balance < 0 ? 'text-red-400' : 'text-green-400'}`}>
                            {formatCurrency(entry.balance)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
