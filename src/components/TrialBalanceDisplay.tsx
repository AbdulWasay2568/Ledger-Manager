import React from 'react';
import type { TrialBalance } from '../types';
import { formatCurrency } from '../utils/accountingUtils';
import { Scale } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { colors } from '../utils/colors';

interface TrialBalanceDisplayProps {
  trialBalance: TrialBalance[];
}

export const TrialBalanceDisplay: React.FC<TrialBalanceDisplayProps> = ({ trialBalance }) => {
  const { theme } = useTheme();
  const totalDebit = trialBalance.reduce((sum, item) => sum + item.debit, 0);
  const totalCredit = trialBalance.reduce((sum, item) => sum + item.credit, 0);
  const isBalanced = Math.abs(totalDebit - totalCredit) < 0.01;

  if (trialBalance.length === 0) {
    return (
      <div className={`rounded-xl shadow-lg p-8 border ${colors[theme].bg.card} ${colors[theme].border.primary}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-linear-to-r from-yellow-500 to-orange-600 p-2 rounded-lg">
            <Scale size={24} className="text-white" />
          </div>
          <h2 className={`text-2xl font-bold ${colors[theme].text.primary}`}>Trial Balance</h2>
        </div>
        <p className={colors[theme].text.tertiary}>No transactions yet. Add transactions to see trial balance.</p>
      </div>
    );
  }

  return (
    <div className={`rounded-xl shadow-lg p-8 mb-6 border ${colors[theme].bg.card} ${colors[theme].border.primary}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-linear-to-r from-yellow-500 to-orange-600 p-2 rounded-lg">
            <Scale size={24} className="text-white" />
          </div>
          <h2 className={`text-2xl font-bold ${colors[theme].text.primary}`}>Trial Balance</h2>
        </div>
        <div className={`px-4 py-2 rounded-lg font-semibold text-sm ${
          isBalanced ? (theme === 'dark' ? 'bg-green-600/30 text-green-300 border border-green-500/50' : 'bg-green-50 text-green-700 border border-green-200') : (theme === 'dark' ? 'bg-red-600/30 text-red-300 border border-red-500/50' : 'bg-red-50 text-red-700 border border-red-200')
        }`}>
          {isBalanced ? '✓ Balanced' : '✗ Not Balanced'}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className={`border-b ${colors[theme].border.primary}`}>
            <tr className={theme === 'dark' ? 'bg-linear-to-r from-yellow-600/30 to-orange-600/30' : 'bg-white'}>
              <th className={`px-4 py-3 text-left text-sm font-semibold ${colors[theme].text.primary}`}>Account</th>
              <th className={`px-4 py-3 text-right text-sm font-semibold ${colors[theme].text.primary}`}>Debit</th>
              <th className={`px-4 py-3 text-right text-sm font-semibold ${colors[theme].text.primary}`}>Credit</th>
            </tr>
          </thead>
          <tbody>
            {trialBalance.map((item, idx) => (
              <tr key={item.account} className={`${idx % 2 === 0 ? colors[theme].bg.secondary : colors[theme].bg.primary}`}>
                <td className={`px-4 py-3 text-sm font-medium ${colors[theme].text.secondary}`}>{item.account}</td>
                <td className={`px-4 py-3 text-right text-sm ${colors[theme].text.secondary}`}>
                  {item.debit > 0 ? formatCurrency(item.debit) : '-'}
                </td>
                <td className={`px-4 py-3 text-right text-sm ${colors[theme].text.secondary}`}>
                  {item.credit > 0 ? formatCurrency(item.credit) : '-'}
                </td>
              </tr>
            ))}
            <tr className={`border-t-2 ${colors[theme].border.primary} ${colors[theme].bg.secondary} font-bold`}>
              <td className={`px-4 py-3 text-sm ${colors[theme].text.primary}`}>TOTAL</td>
              <td className="px-4 py-3 text-right text-sm text-indigo-400">{formatCurrency(totalDebit)}</td>
              <td className="px-4 py-3 text-right text-sm text-indigo-400">{formatCurrency(totalCredit)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {!isBalanced && (
        <div className={`mt-4 p-4 rounded-lg ${theme === 'dark' ? 'bg-red-900/30 border border-red-500/50' : 'bg-red-50 border border-red-200'}`}>
          <p className={`text-sm ${theme === 'dark' ? 'text-red-300' : 'text-red-700'}`}>
            <span className="font-semibold">⚠ Warning:</span> Trial Balance is not balanced. Total Debit ({formatCurrency(totalDebit)}) ≠ Total Credit ({formatCurrency(totalCredit)})
          </p>
        </div>
      )}
    </div>
  );
};
