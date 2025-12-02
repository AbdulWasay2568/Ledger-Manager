import React, { useState } from 'react';
import type { Transaction } from '../types';
import {
  TransactionInput,
  LedgerDisplay,
  TrialBalanceDisplay,
  BalanceSheetDisplay,
  FilterPanel,
  ExportPanel,
  TransactionsList,
} from '../components';
import {
  calculateLedgers,
  calculateTrialBalance,
  calculateBalanceSheet,
} from '../utils/accountingUtils';

export const Home: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);

  const handleAddTransaction = (transaction: Transaction) => {
    const newTransactions = [...transactions, transaction];
    setTransactions(newTransactions);
    setFilteredTransactions(newTransactions);
  };

  const handleDeleteTransaction = (id: string) => {
    const newTransactions = transactions.filter(t => t.id !== id);
    setTransactions(newTransactions);
    setFilteredTransactions(newTransactions);
  };

  const handleFilterChange = (filtered: Transaction[]) => {
    setFilteredTransactions(filtered);
  };

  const ledgers = calculateLedgers(filteredTransactions);
  const trialBalance = calculateTrialBalance(filteredTransactions);
  const balanceSheet = calculateBalanceSheet(filteredTransactions);

  return (
    <>
      {/* Transaction Input */}
      <TransactionInput onAddTransaction={handleAddTransaction} />

      {/* Filter Panel */}
      {transactions.length > 0 && (
        <FilterPanel transactions={transactions} onFilterChange={handleFilterChange} />
      )}

      {/* Export Panel */}
      <ExportPanel
        ledgers={ledgers}
        trialBalance={trialBalance}
        balanceSheet={balanceSheet}
        transactions={transactions}
      />

      {/* Transactions List */}
      <TransactionsList transactions={transactions} onDeleteTransaction={handleDeleteTransaction} />

      {/* Ledgers */}
      <LedgerDisplay ledgers={ledgers} />

      {/* Trial Balance */}
      <TrialBalanceDisplay trialBalance={trialBalance} />

      {/* Balance Sheet */}
      <BalanceSheetDisplay balanceSheet={balanceSheet} />
    </>
  );
};
