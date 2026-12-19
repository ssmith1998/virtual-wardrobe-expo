import { Alert, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '../auth/AuthContext';
import AppCarousel from '../components/app-carousel';
import AppWardrobeItem from '../components/app-wardrobe-item';
import Button from '../components/button';

const PlaceholderImage = require('../../../assets/images/dawgs.jpg');

const wardrobeItems = [
  {
    id: 'item-1',
    name: 'Example Item 1',
    image: PlaceholderImage,
    description: 'A sample piece from your wardrobe.',
  },
  {
    id: 'item-2',
    name: 'Example Item 2',
    image: PlaceholderImage,
    description: 'A sample piece from your wardrobe.',
  },
  {
    id: 'item-3',
    name: 'Example Item 3',
    image: PlaceholderImage,
    description: 'A sample piece from your wardrobe.',
  },
];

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
        <Text style={styles.sectionTitle}>Your wardrobe</Text>
        <AppCarousel
          data={wardrobeItems}
          keyExtractor={(item) => item.id}
          renderItem={(item) => (
            <AppWardrobeItem
              name={item.name}
              image={item.image}
              description={item.description}
              onPress={() => console.log(`${item.name} pressed`)}
            />
          )}
        />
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
    justifyContent: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  footerContainer: {
    width: '100%',
    alignItems: 'center',
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
});
