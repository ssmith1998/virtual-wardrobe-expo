import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppCarousel from '../components/app-carousel';
import AppWardrobeItem from '../components/app-wardrobe-item';
import AppWardrobeItemModal from '../components/app-wardrobe-item-modal';
import endpoints from '../services/endpoints';
import type { WardrobeItem } from '../../types/wardrobe';

export default function Index() {
  const [wardrobeItems, setWardrobeItems] = useState<WardrobeItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<WardrobeItem | null>(null);
  const [startEditingItem, setStartEditingItem] = useState(false);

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
    setStartEditingItem(false);
  };

  const handleItemEdit = (item: WardrobeItem) => {
    setSelectedItem(item);
    setStartEditingItem(true);
  };

  const handleModalClose = () => {
    setSelectedItem(null);
    setStartEditingItem(false);
  };

  const handleSaveItem = async (updatedItem: WardrobeItem) => {
    const { id, ...changes } = updatedItem;
    await endpoints.updateWardrobeItem(id, changes);
    setWardrobeItems((items) =>
      items.map((item) => (item.id === id ? updatedItem : item))
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.footerContainer}>
        <Text style={styles.sectionTitle}>Your Wardrobe</Text>
        <AppCarousel
          data={wardrobeItems}
          keyExtractor={(item) => item.id}
          renderItem={(item) => (
            <AppWardrobeItem
              name={item.name}
              imageUrl={item.imageUrl}
              description={item.description}
              onPress={() => handleItemPress(item)}
              onEdit={() => handleItemEdit(item)}
            />
          )}
        />
      </View>
      {selectedItem ? (
        <AppWardrobeItemModal
          visible
          onClose={handleModalClose}
          item={selectedItem}
          startInEditMode={startEditingItem}
          onSave={handleSaveItem}
        />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F4ED',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerContainer: {
    width: '100%',
    alignItems: 'center',
  },
  sectionTitle: {
    color: '#2E2B26',
    fontSize: 30,
    fontWeight: '600',
    marginBottom: 8,
  },
});
