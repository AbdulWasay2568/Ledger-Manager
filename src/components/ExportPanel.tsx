import React, { useState } from 'react';
import type { LedgerData, TrialBalance, BalanceSheetData } from '../types';
import type { Transaction } from '../types';
import {
  exportLedgersToExcel,
  exportTrialBalanceToExcel,
  exportBalanceSheetToExcel,
  exportTrialBalanceToPDF,
  exportBalanceSheetToPDF,
  exportLedgersToPDF,
} from '../utils/exportUtils';
import { Download, ChevronDown, ChevronUp } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { colors } from '../utils/colors';

interface ExportPanelProps {
  ledgers: LedgerData;
  trialBalance: TrialBalance[];
  balanceSheet: BalanceSheetData;
  transactions: Transaction[];
}

export const ExportPanel: React.FC<ExportPanelProps> = ({
  ledgers,
  trialBalance,
  balanceSheet,
  transactions,
}) => {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const hasData = transactions.length > 0;

  const exportOptions = [
    {
      label: 'Export Ledgers as Excel',
      onClick: () => exportLedgersToExcel(ledgers),
      enabled: hasData,
    },
    {
      label: 'Export Trial Balance as Excel',
      onClick: () => exportTrialBalanceToExcel(trialBalance),
      enabled: hasData,
    },
    {
      label: 'Export Balance Sheet as Excel',
      onClick: () => exportBalanceSheetToExcel(balanceSheet),
      enabled: hasData,
    },
    {
      label: 'Export Ledgers as PDF',
      onClick: () => exportLedgersToPDF(ledgers),
      enabled: hasData,
    },
    {
      label: 'Export Trial Balance as PDF',
      onClick: () => exportTrialBalanceToPDF(trialBalance),
      enabled: hasData,
    },
    {
      label: 'Export Balance Sheet as PDF',
      onClick: () => exportBalanceSheetToPDF(balanceSheet),
      enabled: hasData,
    },
  ];

  return (
    <div className={`rounded-xl shadow-lg p-6 mb-6 ${colors[theme].bg.card}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-3 font-semibold transition mb-4 cursor-pointer ${colors[theme].text.primary}`}
      >
        <Download size={20} className="text-green-400" />
        Export Data
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>

      {isOpen && (
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pt-4 border-t ${colors[theme].border.primary}`}>
          {exportOptions.map((option, idx) => (
            <button
              key={idx}
              onClick={option.onClick}
              disabled={!option.enabled}
              className={`px-4 py-2 rounded-lg font-semibold transition text-sm ${
                option.enabled
                  ? 'bg-linear-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white cursor-pointer shadow-lg'
                  : `${colors[theme].bg.tertiary} ${colors[theme].text.tertiary} cursor-not-allowed`
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}

      {!hasData && (
        <p className={`text-sm mt-4 ${colors[theme].text.tertiary}`}>Add transactions to enable exports.</p>
      )}
    </div>
  );
};
