export interface Transaction {
  id: string;
  date: string;
  description: string;
  account: string;
  debitAmount: number;
  creditAmount: number;
}

export interface Account {
  name: string;
  balance: number;
  totalDebit: number;
  totalCredit: number;
}

export interface LedgerEntry {
  date: string;
  description: string;
  debit: number;
  credit: number;
  balance: number;
}

export interface LedgerData {
  [accountName: string]: LedgerEntry[];
}

export interface TrialBalance {
  account: string;
  debit: number;
  credit: number;
}

export interface BalanceSheetItem {
  account: string;
  amount: number;
}

export interface BalanceSheetData {
  assets: BalanceSheetItem[];
  liabilities: BalanceSheetItem[];
  equity: BalanceSheetItem[];
  totalAssets: number;
  totalLiabilities: number;
  totalEquity: number;
}
