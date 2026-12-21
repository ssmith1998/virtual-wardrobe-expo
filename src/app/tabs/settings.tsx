import { SymbolView } from 'expo-symbols';
import { useEffect, useState } from 'react';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../auth/AuthContext';
import AppProfileMenu from '../components/app-profile-menu';
import { endpoints } from '../services/endpoints';


export default function SettingsScreen() {
  const { signOut } = useAuth();
  const [isProfileMenuVisible, setIsProfileMenuVisible] = useState(false);
  const [profileData, setProfileData] = useState({ name: '', email: '' });
  const closeProfileMenu = () => setIsProfileMenuVisible(false);

  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    try {
      const response = await endpoints.getUserProfile();
      setProfileData({
        name: response.data.email,
        email: response.data.email,
      });
    } catch (error) {
      console.error('Failed to fetch profile data:', error);
    }
  };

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
        accessibilityLabel={`Open profile options for ${profileData.name}`}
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
            tintColor="#D9A92F"
          />
        </View>
        <Text style={styles.profileButtonName}>{profileData.name}</Text>
        <SymbolView
          name={{ ios: 'chevron.down', android: 'expand_more', web: 'expand_more' }}
          size={14}
          tintColor="#716B61"
        />
      </Pressable>

      <View style={styles.content}>
        <Text style={styles.title}>Settings</Text>
      </View>

      <AppProfileMenu
        email={profileData.email}
        name={profileData.name}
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
    backgroundColor: '#F7F4ED',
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
    borderColor: '#E8E1D5',
    backgroundColor: '#FFFEFC',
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
    backgroundColor: '#F0ECE4',
  },
  profileButtonName: {
    color: '#2E2B26',
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#2E2B26',
    fontSize: 20,
    fontWeight: '600',
  },
});
