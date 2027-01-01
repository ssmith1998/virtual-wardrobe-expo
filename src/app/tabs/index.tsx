import { SymbolView } from 'expo-symbols';
import { useEffect, useState } from 'react';
import {
  Alert,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type {
  WardrobeItem,
  WardrobeItemForm,
  WardrobeItemUpdate,
} from '../../types/wardrobe';
import AppCarousel from '../components/app-carousel';
import AppWardrobeItem from '../components/app-wardrobe-item';
import AppWardrobeItemModal from '../components/app-wardrobe-item-modal';
import endpoints from '../services/endpoints';

const EMPTY_WARDROBE_ITEM: WardrobeItemUpdate = {
  name: '',
  imageUrl: '',
  description: '',
};

export default function Index() {
  const [wardrobeItems, setWardrobeItems] = useState<WardrobeItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<WardrobeItem | null>(null);
  const [startEditingItem, setStartEditingItem] = useState(false);
  const [isCreatingItem, setIsCreatingItem] = useState(false);
  const [isDeletingItem, setIsDeletingItem] = useState(false);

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
    setIsCreatingItem(false);
  };

  const handleItemEdit = (item: WardrobeItem) => {
    setSelectedItem(item);
    setStartEditingItem(true);
    setIsCreatingItem(false);
  };

  const handleAddItem = () => {
    setSelectedItem(null);
    setStartEditingItem(false);
    setIsCreatingItem(true);
  };

  const handleModalClose = () => {
    setSelectedItem(null);
    setStartEditingItem(false);
    setIsCreatingItem(false);
  };

  const deleteItem = async (item: WardrobeItem) => {
    setIsDeletingItem(true);

    try {
      await endpoints.deleteWardrobeItems([item.id]);
      setWardrobeItems((items) => items.filter(({ id }) => id !== item.id));
    } catch (error: unknown) {
      console.error('Failed to delete wardrobe item:', error);
      const message =
        error instanceof Error ? error.message : 'Please try again.';
      const alertMessage = `Could not delete "${item.name}". ${message}`;

      if (Platform.OS === 'web') {
        window.alert(alertMessage);
      } else {
        Alert.alert('Could not delete item', alertMessage);
      }
    } finally {
      setIsDeletingItem(false);
    }
  };

  const handleItemDelete = (item: WardrobeItem) => {
    const confirmationMessage = `Delete "${item.name}"? This cannot be undone.`;
    const confirmDelete = () => {
      void deleteItem(item);
    };

    if (Platform.OS === 'web') {
      if (window.confirm(confirmationMessage)) {
        confirmDelete();
      }
      return;
    }

    Alert.alert('Delete wardrobe item?', confirmationMessage, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: confirmDelete },
    ]);
  };

  const handleSaveItem = async (changes: WardrobeItemForm) => {
    if (isCreatingItem) {
      const { data: createdItem } = await endpoints.addWardrobeItem(changes);
      setWardrobeItems((items) => [createdItem, ...items]);
      return;
    }

    if (!selectedItem) {
      throw new Error('Cannot update a wardrobe item without a selection.');
    }

    const { data: updatedItem } = await endpoints.updateWardrobeItem(
      selectedItem.id,
      changes
    );
    setWardrobeItems((items) =>
      items.map((item) =>
        item.id === selectedItem.id
          ? updatedItem ?? {
              ...item,
              name: changes.name,
              description: changes.description,
              imageUrl: changes.image?.uri ?? item.imageUrl,
            }
          : item
      )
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
              onDelete={() => handleItemDelete(item)}
              isDeleting={isDeletingItem}
            />
          )}
        />
      </View>
      {(selectedItem || isCreatingItem) ? (
        <AppWardrobeItemModal
          visible
          onClose={handleModalClose}
          item={selectedItem ?? EMPTY_WARDROBE_ITEM}
          mode={
            isCreatingItem
              ? 'create'
              : startEditingItem
                ? 'edit'
                : 'view'
          }
          onSave={handleSaveItem}
        />
      ) : null}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Add wardrobe item"
        onPress={handleAddItem}
        style={({ pressed }) => [
          styles.addButton,
          pressed && styles.addButtonPressed,
        ]}
      >
        <SymbolView
          name={{ ios: 'plus', android: 'add', web: 'add' }}
          size={26}
          tintColor="#2E2B26"
        />
      </Pressable>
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
  addButton: {
    position: 'absolute',
    right: 24,
    bottom: 96,
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
    backgroundColor: '#E8BC4A',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 10,
  },
  addButtonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.96 }],
  },
});
