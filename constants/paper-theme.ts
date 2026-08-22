import { MD3DarkTheme, MD3LightTheme } from 'react-native-paper';

const primary = '#0D3B7A';
const onPrimary = '#FFFFFF';
const primaryContainer = '#D6E4FF';
const onPrimaryContainer = '#001A41';

export const paperLightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary,
    onPrimary,
    primaryContainer,
    onPrimaryContainer,
  },
};

export const paperDarkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary,
    onPrimary,
    primaryContainer,
    onPrimaryContainer,
  },
};
