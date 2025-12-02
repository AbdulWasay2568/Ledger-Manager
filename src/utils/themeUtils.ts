export const themeClasses = {
  // Light mode
  light: {
    container: 'bg-gradient-to-b from-slate-50 to-slate-100',
    card: 'bg-white border border-slate-200',
    cardDark: 'bg-slate-50',
    header: 'bg-white border-b border-slate-200',
    footer: 'bg-white border-t border-slate-200',
    text: {
      primary: 'text-slate-900',
      secondary: 'text-slate-600',
      tertiary: 'text-slate-500',
    },
    input: 'bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:ring-blue-500',
    select: 'bg-white border border-slate-300 text-slate-900 focus:ring-blue-500',
    label: 'text-slate-700',
    table: {
      header: 'bg-blue-50 border-b border-slate-200',
      headerText: 'text-slate-700',
      row: 'border-b border-slate-200',
      rowAlt: 'bg-slate-50',
    },
    button: {
      primary: 'bg-blue-600 hover:bg-blue-700 text-white',
      secondary: 'bg-slate-200 hover:bg-slate-300 text-slate-800',
      danger: 'text-red-600 hover:bg-red-50',
    },
    gradient: 'bg-gradient-to-b from-blue-50 to-indigo-100',
  },

  // Dark mode
  dark: {
    container: 'bg-linear-to-b from-slate-900 to-slate-950',
    card: 'bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700',
    cardDark: 'bg-slate-700/30',
    header: 'bg-linear-to-b from-slate-900 to-slate-950 border-b border-slate-700',
    footer: 'bg-linear-to-b from-slate-900 to-slate-950 border-t border-slate-700',
    text: {
      primary: 'text-white',
      secondary: 'text-slate-300',
      tertiary: 'text-slate-400',
    },
    input: 'bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:ring-blue-500',
    select: 'bg-slate-700 border border-slate-600 text-white focus:ring-blue-500',
    label: 'text-slate-300',
    table: {
      header: 'bg-linear-to-r from-blue-600/30 to-indigo-600/30 border-b border-slate-600',
      headerText: 'text-blue-300',
      row: 'bg-slate-700/30',
      rowAlt: 'bg-slate-700/10',
    },
    button: {
      primary: 'bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white',
      secondary: 'bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white',
      danger: 'text-red-400 hover:bg-red-900/30',
    },
    gradient: 'bg-linear-to-b from-slate-900 to-slate-950',
  },
};

export const getThemeClasses = (theme: 'light' | 'dark', key: string): string => {
  const keys = key.split('.');
  let value: unknown = themeClasses[theme];
  
  for (const k of keys) {
    if (typeof value === 'object' && value !== null && k in value) {
      value = (value as Record<string, unknown>)[k];
    } else {
      return '';
    }
  }
  
  return typeof value === 'string' ? value : '';
};
