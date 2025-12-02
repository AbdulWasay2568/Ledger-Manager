import React from 'react';
import { BookOpen, TrendingUp, Calculator, Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { colors } from '../utils/colors';

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <header className={`shadow-lg border-b-2 border-indigo-600 ${colors[theme].bg.secondary}`}>
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between flex-wrap gap-6">
          {/* Left Section: Logo & Title */}
          <div className="flex items-center gap-4">
            <div className="bg-linear-to-br from-indigo-500 to-blue-500 p-3 rounded-xl shadow-lg">
              <BookOpen size={32} className="text-white" />
            </div>
            <div>
              <h1 className={`text-3xl font-bold ${colors[theme].text.primary}`}>Ledger Manager</h1>
              <p className={`text-indigo-300 text-sm mt-1 ${isDark ? '' : 'text-indigo-700'}`}>Professional Accounting & Financial Statements</p>
            </div>
          </div>

          {/* Right Section: Feature Badges & Theme Toggle */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg transition border border-indigo-500 border-opacity-30 cursor-pointer ${
              isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-100 hover:bg-slate-200'
            }`}>
              <Calculator size={18} className="text-indigo-400" />
              <span className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>Real-time Calculations</span>
            </div>
            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg transition border border-indigo-500 border-opacity-30 cursor-pointer ${
              isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-100 hover:bg-slate-200'
            }`}>
              <TrendingUp size={18} className="text-indigo-400" />
              <span className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>Live Analytics</span>
            </div>
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition border border-indigo-500 border-opacity-30 cursor-pointer ${
                isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-100 hover:bg-slate-200'
              }`}
              title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            >
              {isDark ? (
                <Sun size={18} className="text-yellow-400" />
              ) : (
                <Moon size={18} className="text-indigo-600" />
              )}
              <span className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                {isDark ? 'Light' : 'Dark'}
              </span>
            </button>
          </div>
        </div>
      </div>
      {/* Decorative bottom border */}
      <div className="h-1 bg-linear-to-r from-indigo-600 via-blue-500 to-purple-600"></div>
    </header>
  );
};
