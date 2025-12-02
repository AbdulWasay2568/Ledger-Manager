import type { Transaction, Account, LedgerData, LedgerEntry, TrialBalance, BalanceSheetData } from '../types';

export const ACCOUNT_TYPES: { [key: string]: 'asset' | 'liability' | 'equity' | 'revenue' | 'expense' } = {
  'Cash': 'asset',
  'Accounts Receivable': 'asset',
  'Inventory': 'asset',
  'Fixed Assets': 'asset',
  'Accounts Payable': 'liability',
  'Short-term Loans': 'liability',
  'Long-term Loans': 'liability',
  'Capital': 'equity',
  'Retained Earnings': 'equity',
  'Sales': 'revenue',
  'Service Revenue': 'revenue',
  'Cost of Goods Sold': 'expense',
  'Operating Expenses': 'expense',
  'Interest Expense': 'expense',
  'Tax Expense': 'expense',
};

export const calculateLedgers = (transactions: Transaction[]): LedgerData => {
  const ledgers: LedgerData = {};

  // Get all unique accounts
  const uniqueAccounts = new Set<string>();
  transactions.forEach(t => uniqueAccounts.add(t.account));

  // Initialize ledgers for each account
  Array.from(uniqueAccounts).forEach(account => {
    ledgers[account] = [];
  });

  // Sort transactions by date
  const sortedTransactions = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Build ledger entries for each account
  const accountBalances: { [key: string]: number } = {};

  sortedTransactions.forEach(transaction => {
    if (!accountBalances[transaction.account]) {
      accountBalances[transaction.account] = 0;
    }

    const netAmount = transaction.debitAmount - transaction.creditAmount;
    accountBalances[transaction.account] += netAmount;

    const entry: LedgerEntry = {
      date: transaction.date,
      description: transaction.description,
      debit: transaction.debitAmount,
      credit: transaction.creditAmount,
      balance: accountBalances[transaction.account],
    };

    ledgers[transaction.account].push(entry);
  });

  return ledgers;
};

export const calculateTrialBalance = (transactions: Transaction[]): TrialBalance[] => {
  const balances: { [key: string]: { debit: number; credit: number } } = {};

  transactions.forEach(transaction => {
    if (!balances[transaction.account]) {
      balances[transaction.account] = { debit: 0, credit: 0 };
    }
    balances[transaction.account].debit += transaction.debitAmount;
    balances[transaction.account].credit += transaction.creditAmount;
  });

  return Object.entries(balances).map(([account, { debit, credit }]) => ({
    account,
    debit,
    credit,
  }));
};

export const calculateBalanceSheet = (transactions: Transaction[]): BalanceSheetData => {
  const trialBalance = calculateTrialBalance(transactions);
  
  const balanceSheetData: BalanceSheetData = {
    assets: [],
    liabilities: [],
    equity: [],
    totalAssets: 0,
    totalLiabilities: 0,
    totalEquity: 0,
  };

  trialBalance.forEach(item => {
    const accountType = ACCOUNT_TYPES[item.account];
    // Net amount: debit - credit (assets have debit balance, liabilities/equity have credit balance)
    const netAmount = item.debit - item.credit;

    if (accountType === 'asset') {
      const amount = Math.abs(netAmount);
      balanceSheetData.assets.push({ account: item.account, amount });
      balanceSheetData.totalAssets += amount;
    } else if (accountType === 'liability') {
      const amount = Math.abs(netAmount);
      balanceSheetData.liabilities.push({ account: item.account, amount });
      balanceSheetData.totalLiabilities += amount;
    } else if (accountType === 'equity') {
      const amount = Math.abs(netAmount);
      balanceSheetData.equity.push({ account: item.account, amount });
      balanceSheetData.totalEquity += amount;
    }
  });

  return balanceSheetData;
};

export const getAccountBalance = (account: string, transactions: Transaction[]): Account => {
  const filtered = transactions.filter(t => t.account === account);
  const totalDebit = filtered.reduce((sum, t) => sum + t.debitAmount, 0);
  const totalCredit = filtered.reduce((sum, t) => sum + t.creditAmount, 0);
  const balance = totalDebit - totalCredit;

  return {
    name: account,
    balance,
    totalDebit,
    totalCredit,
  };
};

export const filterTransactionsByDateRange = (
  transactions: Transaction[],
  startDate: string,
  endDate: string
): Transaction[] => {
  return transactions.filter(t => {
    const transactionDate = new Date(t.date);
    const start = new Date(startDate);
    const end = new Date(endDate);
    return transactionDate >= start && transactionDate <= end;
  });
};

export const formatCurrency = (value: number): string => {
  return 'Rs. ' + new Intl.NumberFormat('en-PK', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};
