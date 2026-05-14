// src/utils/colorPalette.ts
import { ColorSchemeName } from 'react-native';

export const PALETTE = {
  light: {
    backgroundColor: '#ffffff',
    textColor: '#333333',
    placeholderColor: '#828282',
    Grey2: '#4F4F4F',
    primary: '#21D393',
    lightGreen: '#34A853',
    lightBlue: '#F5F7FC'
  },

};

export type ColorScheme = typeof PALETTE['light'];
export type ThemeKey = keyof typeof PALETTE;

export type AppTheme = ColorSchemeName | ThemeKey;
