import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { LedgerData, TrialBalance, BalanceSheetData } from '../types';
import { formatCurrency, formatDate } from './accountingUtils';

export const exportLedgersToExcel = (ledgers: LedgerData, fileName: string = 'Ledgers.xlsx') => {
  const workbook = XLSX.utils.book_new();

  Object.entries(ledgers).forEach(([accountName, entries]) => {
    const data = [
      ['Date', 'Description', 'Debit', 'Credit', 'Balance'],
      ...entries.map(entry => [
        formatDate(entry.date),
        entry.description,
        entry.debit || '',
        entry.credit || '',
        entry.balance,
      ]),
    ];

    const worksheet = XLSX.utils.aoa_to_sheet(data);
    worksheet['!cols'] = [{ wch: 12 }, { wch: 25 }, { wch: 12 }, { wch: 12 }, { wch: 12 }];
    XLSX.utils.book_append_sheet(workbook, worksheet, accountName.substring(0, 31)); // Sheet names limited to 31 chars
  });

  XLSX.writeFile(workbook, fileName);
};

export const exportTrialBalanceToExcel = (
  trialBalance: TrialBalance[],
  fileName: string = 'TrialBalance.xlsx'
) => {
  const totalDebit = trialBalance.reduce((sum, item) => sum + item.debit, 0);
  const totalCredit = trialBalance.reduce((sum, item) => sum + item.credit, 0);

  const data = [
    ['Account', 'Debit', 'Credit'],
    ...trialBalance.map(item => [item.account, item.debit || '', item.credit || '']),
    ['TOTAL', totalDebit, totalCredit],
  ];

  const worksheet = XLSX.utils.aoa_to_sheet(data);
  worksheet['!cols'] = [{ wch: 25 }, { wch: 15 }, { wch: 15 }];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Trial Balance');
  XLSX.writeFile(workbook, fileName);
};

export const exportBalanceSheetToExcel = (
  balanceSheet: BalanceSheetData,
  fileName: string = 'BalanceSheet.xlsx'
) => {
  const worksheet = XLSX.utils.aoa_to_sheet([]);

  let row = 1;
  worksheet['!cols'] = [{ wch: 25 }, { wch: 15 }];

  // Assets
  worksheet[`A${row}`] = { v: 'ASSETS', t: 's' };
  row++;
  balanceSheet.assets.forEach(asset => {
    worksheet[`A${row}`] = { v: asset.account, t: 's' };
    worksheet[`B${row}`] = { v: asset.amount, t: 'n' };
    row++;
  });
  worksheet[`A${row}`] = { v: 'Total Assets', t: 's' };
  worksheet[`B${row}`] = { v: balanceSheet.totalAssets, t: 'n' };
  row += 2;

  // Liabilities
  worksheet[`A${row}`] = { v: 'LIABILITIES', t: 's' };
  row++;
  balanceSheet.liabilities.forEach(liability => {
    worksheet[`A${row}`] = { v: liability.account, t: 's' };
    worksheet[`B${row}`] = { v: liability.amount, t: 'n' };
    row++;
  });
  worksheet[`A${row}`] = { v: 'Total Liabilities', t: 's' };
  worksheet[`B${row}`] = { v: balanceSheet.totalLiabilities, t: 'n' };
  row += 2;

  // Equity
  worksheet[`A${row}`] = { v: 'EQUITY', t: 's' };
  row++;
  balanceSheet.equity.forEach(eq => {
    worksheet[`A${row}`] = { v: eq.account, t: 's' };
    worksheet[`B${row}`] = { v: eq.amount, t: 'n' };
    row++;
  });
  worksheet[`A${row}`] = { v: 'Total Equity', t: 's' };
  worksheet[`B${row}`] = { v: balanceSheet.totalEquity, t: 'n' };

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Balance Sheet');
  XLSX.writeFile(workbook, fileName);
};

export const exportTrialBalanceToPDF = (
  trialBalance: TrialBalance[],
  fileName: string = 'TrialBalance.pdf'
) => {
  const doc = new jsPDF();
  const totalDebit = trialBalance.reduce((sum, item) => sum + item.debit, 0);
  const totalCredit = trialBalance.reduce((sum, item) => sum + item.credit, 0);

  doc.text('Trial Balance', 14, 15);

  const tableData = trialBalance.map(item => [
    item.account,
    formatCurrency(item.debit),
    formatCurrency(item.credit),
  ]);

  tableData.push(['TOTAL', formatCurrency(totalDebit), formatCurrency(totalCredit)]);

  autoTable(doc, {
    head: [['Account', 'Debit', 'Credit']],
    body: tableData,
    startY: 25,
  });

  doc.save(fileName);
};

export const exportBalanceSheetToPDF = (
  balanceSheet: BalanceSheetData,
  fileName: string = 'BalanceSheet.pdf'
) => {
  const doc = new jsPDF();
  let currentY = 15;

  doc.text('BALANCE SHEET', 14, currentY);
  currentY += 10;

  // Assets
  doc.setFontSize(12);
  doc.text('ASSETS', 14, currentY);
  currentY += 5;

  const assetsData = balanceSheet.assets.map(asset => [asset.account, formatCurrency(asset.amount)]);
  assetsData.push(['Total Assets', formatCurrency(balanceSheet.totalAssets)]);

  autoTable(doc, {
    head: [['Account', 'Amount']],
    body: assetsData,
    startY: currentY,
    margin: { left: 14 },
  });

  currentY = ((doc as unknown) as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10;

  // Liabilities
  doc.text('LIABILITIES', 14, currentY);
  currentY += 5;

  const liabilitiesData = balanceSheet.liabilities.map(liability => [
    liability.account,
    formatCurrency(liability.amount),
  ]);
  liabilitiesData.push(['Total Liabilities', formatCurrency(balanceSheet.totalLiabilities)]);

  autoTable(doc, {
    head: [['Account', 'Amount']],
    body: liabilitiesData,
    startY: currentY,
    margin: { left: 14 },
  });

  currentY = ((doc as unknown) as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10;

  // Equity
  doc.text('EQUITY', 14, currentY);
  currentY += 5;

  const equityData = balanceSheet.equity.map(eq => [eq.account, formatCurrency(eq.amount)]);
  equityData.push(['Total Equity', formatCurrency(balanceSheet.totalEquity)]);

  autoTable(doc, {
    head: [['Account', 'Amount']],
    body: equityData,
    startY: currentY,
    margin: { left: 14 },
  });

  doc.save(fileName);
};

export const exportLedgersToPDF = (ledgers: LedgerData, fileName: string = 'Ledgers.pdf') => {
  const doc = new jsPDF();
  let firstPage = true;

  Object.entries(ledgers).forEach(([accountName, entries]) => {
    if (!firstPage) {
      doc.addPage();
    }
    firstPage = false;

    doc.text(`Ledger: ${accountName}`, 14, 15);

    const tableData = entries.map(entry => [
      formatDate(entry.date),
      entry.description,
      formatCurrency(entry.debit),
      formatCurrency(entry.credit),
      formatCurrency(entry.balance),
    ]);

    autoTable(doc, {
      head: [['Date', 'Description', 'Debit', 'Credit', 'Balance']],
      body: tableData,
      startY: 25,
      margin: { left: 14 },
    });
  });

  doc.save(fileName);
};
