import React, { useState } from 'react';
import type { Transaction } from '../types';
import { ACCOUNT_TYPES } from '../utils/accountingUtils';
import { Plus } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { colors } from '../utils/colors';

interface TransactionInputProps {
  onAddTransaction: (transaction: Transaction) => void;
}

export const TransactionInput: React.FC<TransactionInputProps> = ({
  onAddTransaction,
}) => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    description: '',
    account: Object.keys(ACCOUNT_TYPES)[0],
    debitAmount: '',
    creditAmount: '',
  });

  const [errors, setErrors] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: string[] = [];

    if (!formData.date) newErrors.push('Date is required');
    if (!formData.description.trim()) newErrors.push('Description is required');
    if (!formData.account) newErrors.push('Account is required');

    const debit = parseFloat(formData.debitAmount);
    const credit = parseFloat(formData.creditAmount);

    if (isNaN(debit) && isNaN(credit)) {
      newErrors.push('Either debit or credit amount must be entered');
    }

    if (!isNaN(debit) && debit < 0) newErrors.push('Debit amount cannot be negative');
    if (!isNaN(credit) && credit < 0) newErrors.push('Credit amount cannot be negative');

    if (!isNaN(debit) && !isNaN(credit) && debit > 0 && credit > 0) {
      newErrors.push('Cannot have both debit and credit amounts');
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      date: formData.date,
      description: formData.description,
      account: formData.account,
      debitAmount: parseFloat(formData.debitAmount) || 0,
      creditAmount: parseFloat(formData.creditAmount) || 0,
    };

    onAddTransaction(newTransaction);

    // Reset form
    setFormData({
      date: new Date().toISOString().split('T')[0],
      description: '',
      account: Object.keys(ACCOUNT_TYPES)[0],
      debitAmount: '',
      creditAmount: '',
    });
    setErrors([]);
  };

  return (
    <div className={`rounded-xl shadow-lg p-8 mb-6 ${colors[theme].bg.card}`}>
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-linear-to-r from-blue-500 to-indigo-600 p-2 rounded-lg">
          <Plus size={24} className="text-white" />
        </div>
        <h2 className={`text-2xl font-bold ${colors[theme].text.primary}`}>New Transaction</h2>
      </div>

      {errors.length > 0 && (
        <div className={`rounded-lg p-4 mb-6 bg-red-900/30 border border-red-500/50`}>
          {errors.map((error, idx) => (
            <p key={idx} className={`text-sm ${colors[theme].status.error}`}>
              • {error}
            </p>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div>
          <label className={`block text-sm font-semibold mb-2 ${colors[theme].text.secondary}`}>Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className={`w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer transition ${colors[theme].bg.input}`}
          />
        </div>

        <div>
          <label className={`block text-sm font-semibold mb-2 ${colors[theme].text.secondary}`}>Description</label>
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter description"
            className={`w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${colors[theme].bg.input}`}
          />
        </div>

        <div>
          <label className={`block text-sm font-semibold mb-2 ${colors[theme].text.secondary}`}>Account</label>
          <select
            name="account"
            value={formData.account}
            onChange={handleChange}
            className={`w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${colors[theme].bg.input}`}
          >
            {Object.keys(ACCOUNT_TYPES).map(account => (
              <option key={account} value={account}>
                {account}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={`block text-sm font-semibold mb-2 ${colors[theme].text.secondary}`}>Debit Amount</label>
          <input
            type="number"
            name="debitAmount"
            value={formData.debitAmount}
            onChange={handleChange}
            placeholder="0.00"
            step="0.01"
            min="0"
            className={`w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${colors[theme].bg.input}`}
          />
        </div>

        <div>
          <label className={`block text-sm font-semibold mb-2 ${colors[theme].text.secondary}`}>Credit Amount</label>
          <input
            type="number"
            name="creditAmount"
            value={formData.creditAmount}
            onChange={handleChange}
            placeholder="0.00"
            step="0.01"
            min="0"
            className={`w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${colors[theme].bg.input}`}
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className={`w-full font-bold py-2.5 px-4 rounded-lg transition duration-200 cursor-pointer shadow-lg ${colors[theme].button.primary}`}
          >
            Add Transaction
          </button>
        </div>
      </form>
    </div>
  );
};
