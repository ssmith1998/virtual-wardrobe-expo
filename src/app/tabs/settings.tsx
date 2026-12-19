import { useState } from 'react';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SymbolView } from 'expo-symbols';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../auth/AuthContext';
import AppProfileMenu from '../components/app-profile-menu';

const placeholderUser = {
  name: 'Taylor Morgan',
  email: 'taylor.morgan@example.com',
};

export default function SettingsScreen() {
  const { signOut } = useAuth();
  const [isProfileMenuVisible, setIsProfileMenuVisible] = useState(false);

  const closeProfileMenu = () => setIsProfileMenuVisible(false);

  const handleSignOut = async () => {
    try {
      await signOut();
      closeProfileMenu();
    } catch (error) {
      console.error('Failed to clear saved tokens:', error);
      Alert.alert('Logout failed', 'Could not clear saved tokens. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Pressable
        accessibilityLabel={`Open profile options for ${placeholderUser.name}`}
        accessibilityRole="button"
        onPress={() => setIsProfileMenuVisible(true)}
        style={({ pressed }) => [
          styles.profileButton,
          pressed && styles.pressed,
        ]}
      >
        <View style={styles.profileIcon}>
          <SymbolView
            name={{ ios: 'person.fill', android: 'person', web: 'person' }}
            size={18}
            tintColor="#ffd33d"
          />
        </View>
        <Text style={styles.profileButtonName}>{placeholderUser.name}</Text>
        <SymbolView
          name={{ ios: 'chevron.down', android: 'expand_more', web: 'expand_more' }}
          size={14}
          tintColor="#c4c9cf"
        />
      </Pressable>

      <View style={styles.content}>
        <Text style={styles.title}>Settings</Text>
      </View>

      <AppProfileMenu
        email={placeholderUser.email}
        name={placeholderUser.name}
        onClose={closeProfileMenu}
        onSignOut={handleSignOut}
        visible={isProfileMenuVisible}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    paddingHorizontal: 20,
  },
  profileButton: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 10,
    paddingHorizontal: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#454c54',
    backgroundColor: '#343a40',
  },
  pressed: {
    opacity: 0.75,
  },
  profileIcon: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: '#454c54',
  },
  profileButtonName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
});
