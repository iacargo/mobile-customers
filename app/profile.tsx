import { StyleSheet, View } from 'react-native';
import { Avatar, Text } from 'react-native-paper';

import { useAppSelector } from '@/store/hooks';

export default function ProfileScreen() {
  const { name, cid, avatarUrl } = useAppSelector((state) => state.auth);

  return (
    <View style={styles.container}>
      {avatarUrl ? (
        <Avatar.Image size={96} source={{ uri: avatarUrl }} />
      ) : (
        <Avatar.Text size={96} label={name.slice(0, 2).toUpperCase()} />
      )}
      <Text variant="titleLarge" style={styles.name}>
        {name}
      </Text>
      <Text variant="bodyMedium" style={styles.cid}>
        {cid}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  name: {
    marginTop: 16,
    fontWeight: 'bold',
  },
  cid: {
    marginTop: 4,
    opacity: 0.7,
  },
});
