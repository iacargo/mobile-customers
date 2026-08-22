import type { DrawerContentComponentProps } from '@react-navigation/drawer';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Avatar, Button, Divider, Icon, Text, TouchableRipple, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logout } from '@/store/slices/auth-slice';

export function AppDrawerContent(props: DrawerContentComponentProps) {
  const dispatch = useAppDispatch();
  const { name, cid, avatarUrl } = useAppSelector((state) => state.auth);
  const insets = useSafeAreaInsets();
  const theme = useTheme();

  const goToProfile = () => {
    props.navigation.closeDrawer();
    router.push('/profile');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View
        style={[
          styles.profileWrapper,
          { backgroundColor: theme.colors.primary, paddingTop: insets.top + 20 },
        ]}>
        <TouchableRipple onPress={goToProfile} style={styles.profile} borderless>
          <>
            {avatarUrl ? (
              <Avatar.Image size={56} source={{ uri: avatarUrl }} />
            ) : (
              <Avatar.Text
                size={56}
                label={name.slice(0, 2).toUpperCase()}
                color={theme.colors.primary}
                style={{ backgroundColor: theme.colors.onPrimary }}
              />
            )}
            <View style={styles.profileInfo}>
              <Text
                variant="titleMedium"
                style={[styles.name, { color: theme.colors.onPrimary }]}
                numberOfLines={1}>
                {name}
              </Text>
              <Text
                variant="bodySmall"
                style={[styles.cid, { color: theme.colors.onPrimary }]}
                numberOfLines={1}>
                {cid}
              </Text>
            </View>
            <Icon source="chevron-right" size={22} color={theme.colors.onPrimary} />
          </>
        </TouchableRipple>
      </View>
      <DrawerContentScrollView {...props} contentContainerStyle={styles.items}>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>
      <Divider />
      <Button
        style={[styles.logoutButton, { paddingBottom: insets.bottom }]}
        contentStyle={styles.logoutButtonContent}
        labelStyle={styles.logoutLabel}
        icon="logout"
        mode="text"
        textColor={theme.colors.error}
        onPress={() => dispatch(logout())}>
        Déconnexion
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileWrapper: {
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
  },
  profileInfo: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontWeight: 'bold',
  },
  cid: {
    marginTop: 2,
    opacity: 0.8,
  },
  items: {
    paddingTop: 8,
  },
  logoutButton: {
    marginHorizontal: 4,
    marginVertical: 8,
  },
  logoutButtonContent: {
    justifyContent: 'flex-start',
    flexDirection: 'row-reverse',
    paddingVertical: 4,
  },
  logoutLabel: {
    fontSize: 15,
  },
});
