import React from 'react';
import type { BalanceSheetData } from '../types';
import { formatCurrency } from '../utils/accountingUtils';
import { FileText } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { colors } from '../utils/colors';

interface BalanceSheetDisplayProps {
  balanceSheet: BalanceSheetData;
}

export const BalanceSheetDisplay: React.FC<BalanceSheetDisplayProps> = ({ balanceSheet }) => {
  const { theme } = useTheme();
  const isBalanced = Math.abs(
    balanceSheet.totalAssets - (balanceSheet.totalLiabilities + balanceSheet.totalEquity)
  ) < 0.01;

  if (
    balanceSheet.assets.length === 0 &&
    balanceSheet.liabilities.length === 0 &&
    balanceSheet.equity.length === 0
  ) {
    return (
      <div className={`rounded-xl shadow-lg p-8 border ${colors[theme].bg.card} ${colors[theme].border.primary}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-linear-to-r from-cyan-500 to-blue-600 p-2 rounded-lg">
            <FileText size={24} className="text-white" />
          </div>
          <h2 className={`text-2xl font-bold ${colors[theme].text.primary}`}>Balance Sheet</h2>
        </div>
        <p className={colors[theme].text.tertiary}>No transactions yet. Add transactions to see balance sheet.</p>
      </div>
    );
  }

  return (
    <div className={`rounded-xl shadow-lg p-8 mb-6 border ${colors[theme].bg.card} ${colors[theme].border.primary}`}>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-linear-to-r from-cyan-500 to-blue-600 p-2 rounded-lg">
            <FileText size={24} className="text-white" />
          </div>
          <h2 className={`text-2xl font-bold ${colors[theme].text.primary}`}>Balance Sheet</h2>
        </div>
        <div className={`px-4 py-2 rounded-lg font-semibold text-sm ${
          isBalanced ? (theme === 'dark' ? 'bg-green-600/30 text-green-300 border border-green-500/50' : 'bg-green-50 text-green-700 border border-green-200') : (theme === 'dark' ? 'bg-red-600/30 text-red-300 border border-red-500/50' : 'bg-red-50 text-red-700 border border-red-200')
        }`}>
          {isBalanced ? '✓ Balanced' : '✗ Not Balanced'}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Assets */}
        <div className={`border rounded-lg p-5 ${colors[theme].bg.secondary} ${colors[theme].border.primary}`}>
          <h3 className={`text-lg font-bold mb-5 pb-3 border-b ${colors[theme].border.primary} ${theme === 'dark' ? 'text-cyan-300' : 'text-cyan-600'}`}>ASSETS</h3>
          <div className="space-y-3 mb-5">
            {balanceSheet.assets.map(asset => (
              <div key={asset.account} className="flex justify-between items-center">
                <span className={colors[theme].text.secondary}>{asset.account}</span>
                <span className={`font-semibold ${theme === 'dark' ? 'text-cyan-300' : 'text-cyan-600'}`}>{formatCurrency(asset.amount)}</span>
              </div>
            ))}
          </div>
          <div className={`border-t-2 pt-3 flex justify-between items-center font-bold ${colors[theme].border.primary}`}>
            <span className={colors[theme].text.primary}>Total Assets</span>
            <span className={`text-lg ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`}>{formatCurrency(balanceSheet.totalAssets)}</span>
          </div>
        </div>

        {/* Liabilities & Equity */}
        <div className="space-y-6">
          {/* Liabilities */}
          <div className={`border rounded-lg p-5 ${colors[theme].bg.secondary} ${colors[theme].border.primary}`}>
            <h3 className={`text-lg font-bold mb-5 pb-3 border-b ${colors[theme].border.primary} ${theme === 'dark' ? 'text-orange-300' : 'text-orange-600'}`}>LIABILITIES</h3>
            <div className="space-y-3 mb-5">
              {balanceSheet.liabilities.map(liability => (
                <div key={liability.account} className="flex justify-between items-center">
                  <span className={colors[theme].text.secondary}>{liability.account}</span>
                  <span className={`font-semibold ${theme === 'dark' ? 'text-orange-300' : 'text-orange-600'}`}>{formatCurrency(liability.amount)}</span>
                </div>
              ))}
            </div>
            <div className={`border-t-2 pt-3 flex justify-between items-center font-bold ${colors[theme].border.primary}`}>
              <span className={colors[theme].text.primary}>Total Liabilities</span>
              <span className={theme === 'dark' ? 'text-orange-400' : 'text-orange-600'}>{formatCurrency(balanceSheet.totalLiabilities)}</span>
            </div>
          </div>

          {/* Equity */}
          <div className={`border rounded-lg p-5 ${colors[theme].bg.secondary} ${colors[theme].border.primary}`}>
            <h3 className={`text-lg font-bold mb-5 pb-3 border-b ${colors[theme].border.primary} ${theme === 'dark' ? 'text-emerald-300' : 'text-emerald-600'}`}>EQUITY</h3>
            <div className="space-y-3 mb-5">
              {balanceSheet.equity.map(eq => (
                <div key={eq.account} className="flex justify-between items-center">
                  <span className={colors[theme].text.secondary}>{eq.account}</span>
                  <span className={`font-semibold ${theme === 'dark' ? 'text-green-300' : 'text-green-600'}`}>{formatCurrency(eq.amount)}</span>
                </div>
              ))}
            </div>
            <div className={`border-t-2 pt-3 flex justify-between items-center font-bold ${colors[theme].border.primary}`}>
              <span className={colors[theme].text.primary}>Total Equity</span>
              <span className={theme === 'dark' ? 'text-green-400' : 'text-green-600'}>{formatCurrency(balanceSheet.totalEquity)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Totals Check */}
      <div className={`p-5 border rounded-lg ${theme === 'dark' ? 'bg-linear-to-r from-slate-700/50 to-slate-600/50 border-slate-700' : 'bg-slate-100 border-slate-300'}`}>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className={`text-sm mb-2 ${colors[theme].text.tertiary}`}>Total Assets</p>
            <p className={`text-xl font-bold ${theme === 'dark' ? 'text-cyan-300' : 'text-cyan-600'}`}>{formatCurrency(balanceSheet.totalAssets)}</p>
          </div>
          <div>
            <p className={`text-sm mb-2 ${colors[theme].text.tertiary}`}>Total Liabilities & Equity</p>
            <p className={`text-xl font-bold ${colors[theme].text.primary}`}>
              {formatCurrency(balanceSheet.totalLiabilities + balanceSheet.totalEquity)}
            </p>
          </div>
          <div>
            <p className={`text-sm mb-2 ${colors[theme].text.tertiary}`}>Difference</p>
            <p className={`text-xl font-bold ${isBalanced ? (theme === 'dark' ? 'text-green-400' : 'text-green-600') : (theme === 'dark' ? 'text-red-400' : 'text-red-600')}`}>
              {formatCurrency(Math.abs(balanceSheet.totalAssets - (balanceSheet.totalLiabilities + balanceSheet.totalEquity)))}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
