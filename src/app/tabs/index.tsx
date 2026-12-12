import { Alert, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '../../auth/AuthContext';
import WardrobeItem from '../components/app-wardrobe-item';
import Button from '../components/button';

const PlaceholderImage = require('../../../assets/images/dawgs.jpg');

export default function Index() {
  const { signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Failed to clear saved tokens:', error);
      Alert.alert('Logout failed', 'Could not clear saved tokens. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.imageContainer}>
        <Text style={{ color: 'white', fontSize: 24, textAlign: 'center' }}>
          Welcome to the Virtual Wardrobe App!
        </Text>
      </View>
      <View style={styles.footerContainer}>
        <WardrobeItem />
        <Button label="Log out" onPress={() => void handleSignOut()} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
  },
  imageContainer: {
    flex: 1,
    paddingTop: Platform.select({ web: 96, default: 20 }),
  },
  footerContainer: {
    flex: 1 / 3,
    alignItems: 'center',
  },
});
