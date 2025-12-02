import React from 'react';
import type { Transaction } from '../types';
import { formatCurrency, formatDate } from '../utils/accountingUtils';
import { Trash2 } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { colors } from '../utils/colors';

interface TransactionsListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
}

export const TransactionsList: React.FC<TransactionsListProps> = ({
  transactions,
  onDeleteTransaction,
}) => {
  const { theme } = useTheme();
  if (transactions.length === 0) {
    return (
      <div className={`rounded-xl shadow-lg p-8 border ${colors[theme].bg.card} ${colors[theme].border.primary}`}>
        <h2 className={`text-2xl font-bold mb-4 ${colors[theme].text.primary}`}>Transactions</h2>
        <p className={colors[theme].text.tertiary}>No transactions yet. Add one to get started.</p>
      </div>
    );
  }

  return (
    <div className={`rounded-xl shadow-lg p-8 mb-6 border ${colors[theme].bg.card} ${colors[theme].border.primary}`}>
      <h2 className={`text-2xl font-bold mb-6 ${colors[theme].text.primary}`}>Transactions ({transactions.length})</h2>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className={`border-b ${colors[theme].border.primary}`}>
            <tr className={theme === 'dark' ? 'bg-linear-to-r from-purple-600/30 to-pink-600/30' : 'bg-white'}>
              <th className={`px-4 py-3 text-left text-sm font-semibold ${colors[theme].text.primary}`}>Date</th>
              <th className={`px-4 py-3 text-left text-sm font-semibold ${colors[theme].text.primary}`}>Description</th>
              <th className={`px-4 py-3 text-left text-sm font-semibold ${colors[theme].text.primary}`}>Account</th>
              <th className={`px-4 py-3 text-right text-sm font-semibold ${colors[theme].text.primary}`}>Debit</th>
              <th className={`px-4 py-3 text-right text-sm font-semibold ${colors[theme].text.primary}`}>Credit</th>
              <th className={`px-4 py-3 text-center text-sm font-semibold ${colors[theme].text.primary}`}>Action</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction, idx) => (
              <tr key={transaction.id} className={`${idx % 2 === 0 ? colors[theme].bg.secondary : colors[theme].bg.primary}`}>
                <td className={`px-4 py-3 text-sm ${colors[theme].text.secondary}`}>{formatDate(transaction.date)}</td>
                <td className={`px-4 py-3 text-sm ${colors[theme].text.secondary}`}>{transaction.description}</td>
                <td className={`px-4 py-3 text-sm font-medium ${colors[theme].text.secondary}`}>{transaction.account}</td>
                <td className={`px-4 py-3 text-right text-sm ${colors[theme].text.secondary}`}>
                  {transaction.debitAmount > 0 ? formatCurrency(transaction.debitAmount) : '-'}
                </td>
                <td className={`px-4 py-3 text-right text-sm ${colors[theme].text.secondary}`}>
                  {transaction.creditAmount > 0 ? formatCurrency(transaction.creditAmount) : '-'}
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => onDeleteTransaction(transaction.id)}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded transition cursor-pointer ${colors[theme].button.danger}`}
                    title="Delete transaction"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
