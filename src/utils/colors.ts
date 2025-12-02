type Theme = 'light' | 'dark';

interface ThemeColors {
  // Backgrounds
  bg: {
    primary: string;
    secondary: string;
    tertiary: string;
    card: string;
    input: string;
  };
  
  // Text
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
    inverse: string;
  };
  
  // Borders
  border: {
    primary: string;
    secondary: string;
    light: string;
  };
  
  // Buttons
  button: {
    primary: string;
    primaryHover: string;
    secondary: string;
    secondaryHover: string;
    danger: string;
    dangerHover: string;
  };
  
  // Status colors
  status: {
    success: string;
    error: string;
    warning: string;
    info: string;
  };
  
  // Tables
  table: {
    headerBg: string;
    headerText: string;
    rowBg: string;
    rowAltBg: string;
    borderColor: string;
  };
  
  // Accents
  accent: {
    blue: string;
    indigo: string;
    green: string;
    red: string;
    yellow: string;
    orange: string;
    cyan: string;
  };
}

export const colors: Record<Theme, ThemeColors> = {
  light: {
    bg: {
      primary: 'bg-gradient-to-b from-slate-50 to-slate-100',
      secondary: 'bg-white',
      tertiary: 'bg-slate-50',
      card: 'bg-white border border-slate-200',
      input: 'bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:ring-blue-500',
    },
    text: {
      primary: 'text-slate-900',
      secondary: 'text-slate-600',
      tertiary: 'text-slate-500',
      inverse: 'text-white',
    },
    border: {
      primary: 'border-slate-200',
      secondary: 'border-slate-300',
      light: 'border-slate-100',
    },
    button: {
      primary: 'bg-blue-600 hover:bg-blue-700 text-white',
      primaryHover: 'hover:bg-blue-700',
      secondary: 'bg-slate-200 hover:bg-slate-300 text-slate-800',
      secondaryHover: 'hover:bg-slate-300',
      danger: 'text-red-600 hover:bg-red-50',
      dangerHover: 'hover:bg-red-50',
    },
    status: {
      success: 'text-green-600',
      error: 'text-red-600',
      warning: 'text-yellow-600',
      info: 'text-blue-600',
    },
    table: {
      headerBg: 'bg-blue-50',
      headerText: 'text-slate-700',
      rowBg: 'bg-white',
      rowAltBg: 'bg-slate-50',
      borderColor: 'border-slate-200',
    },
    accent: {
      blue: 'text-blue-600',
      indigo: 'text-indigo-600',
      green: 'text-green-600',
      red: 'text-red-600',
      yellow: 'text-yellow-600',
      orange: 'text-orange-600',
      cyan: 'text-cyan-600',
    },
  },

  dark: {
    bg: {
      primary: 'bg-linear-to-b from-slate-900 to-slate-950',
      secondary: 'bg-gradient-to-br from-slate-800 to-slate-900',
      tertiary: 'bg-slate-700/30',
      card: 'bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700',
      input: 'bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:ring-blue-500',
    },
    text: {
      primary: 'text-white',
      secondary: 'text-slate-300',
      tertiary: 'text-slate-400',
      inverse: 'text-slate-900',
    },
    border: {
      primary: 'border-slate-700',
      secondary: 'border-slate-600',
      light: 'border-slate-800',
    },
    button: {
      primary: 'bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white',
      primaryHover: 'hover:from-blue-700 hover:to-indigo-700',
      secondary: 'bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white',
      secondaryHover: 'hover:bg-slate-600',
      danger: 'text-red-400 hover:bg-red-900/30',
      dangerHover: 'hover:bg-red-900/30',
    },
    status: {
      success: 'text-green-400',
      error: 'text-red-400',
      warning: 'text-yellow-400',
      info: 'text-blue-400',
    },
    table: {
      headerBg: 'bg-linear-to-r from-blue-600/30 to-indigo-600/30',
      headerText: 'text-blue-300',
      rowBg: 'bg-slate-700/30',
      rowAltBg: 'bg-slate-700/10',
      borderColor: 'border-slate-600',
    },
    accent: {
      blue: 'text-blue-400',
      indigo: 'text-indigo-400',
      green: 'text-green-400',
      red: 'text-red-400',
      yellow: 'text-yellow-400',
      orange: 'text-orange-400',
      cyan: 'text-cyan-400',
    },
  },
};

export const getColor = (theme: Theme, colorPath: string): string => {
  const keys = colorPath.split('.');
  let value: unknown = colors[theme];
  
  for (const key of keys) {
    if (typeof value === 'object' && value !== null && key in value) {
      value = (value as Record<string, unknown>)[key];
    } else {
      return '';
    }
  }
  
  return typeof value === 'string' ? value : '';
};

export type { Theme, ThemeColors };
