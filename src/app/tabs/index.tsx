import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppCarousel from '../components/app-carousel';
import AppWardrobeItem from '../components/app-wardrobe-item';
import AppWardrobeItemModal from '../components/app-wardrobe-item-modal';
import endpoints from '../services/endpoints';

type WardrobeItem = {
  id: string;
  name: string;
  imageUrl: string;
  description: string;
};

export default function Index() {
  const [wardrobeItems, setWardrobeItems] = useState<WardrobeItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<WardrobeItem | null>(null);

  useEffect(() => {
    let isMounted = true;

    endpoints
      .getWardrobeItems()
      .then(({ data }) => {
        if (isMounted) {
          setWardrobeItems(data);
        }
      })
      .catch((error: unknown) => {
        if (isMounted) {
          console.error('Error fetching wardrobe items:', error);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const handleItemPress = (item: WardrobeItem) => {
    setSelectedItem(item);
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
              imageUrl={item.imageUrl}
              description={item.description}
              onPress={handleItemPress.bind(null, item)}
            />
          )}
        />
      </View>
      <AppWardrobeItemModal
        visible={selectedItem !== null}
        onClose={() => setSelectedItem(null)}
        item={selectedItem || {
          name: 'Sample Item',
          imageUrl: 'https://via.placeholder.com/150',
          description: 'This is a sample wardrobe item.',
        }}
      >
      </AppWardrobeItemModal>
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
