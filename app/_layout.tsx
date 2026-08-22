import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Drawer } from 'expo-router/drawer';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';
import { PaperProvider } from 'react-native-paper';
import { Provider as StoreProvider } from 'react-redux';

import { AppDrawerContent } from '@/components/app-drawer-content';
import { paperDarkTheme, paperLightTheme } from '@/constants/paper-theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useDrawerWidth } from '@/hooks/use-drawer-width';
import { store } from '@/store';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const drawerWidth = useDrawerWidth();

  return (
    <StoreProvider store={store}>
      <PaperProvider theme={isDark ? paperDarkTheme : paperLightTheme}>
        <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <Drawer
              drawerContent={(props) => <AppDrawerContent {...props} />}
              screenOptions={{
                drawerStyle: { width: drawerWidth },
              }}>
              <Drawer.Screen
                name="(tabs)"
                options={{ title: 'Home', drawerLabel: 'Home' }}
              />
              <Drawer.Screen
                name="profile"
                options={{ title: 'Profil', drawerItemStyle: { display: 'none' } }}
              />
            </Drawer>
          </GestureHandlerRootView>
          <StatusBar style="auto" />
        </ThemeProvider>
      </PaperProvider>
    </StoreProvider>
  );
}
