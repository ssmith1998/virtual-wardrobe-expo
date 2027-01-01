import { SymbolView } from 'expo-symbols';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { WardrobeItemUpdate } from '../../types/wardrobe';

type AppWardrobeItemProps = WardrobeItemUpdate & {
  onPress?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  isDeleting?: boolean;
};

export default function AppWardrobeItem({
  name,
  imageUrl,
  description,
  onPress,
  onEdit,
  onDelete,
  isDeleting = false,
}: AppWardrobeItemProps) {
  const itemDetails = (
    <>
      <Image
        resizeMode="cover"
        source={{ uri: imageUrl }}
        style={styles.image}
      />
      <Text style={styles.description} numberOfLines={2}>
        {description}
      </Text>
    </>
  );

  return (
    <View style={styles.card}>
      <View style={styles.titleRow}>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>
        {onEdit ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Edit ${name}`}
            onPress={onEdit}
            style={({ pressed }) => [
              styles.editButton,
              pressed && styles.editButtonPressed,
            ]}
          >
            <SymbolView
              name={{ ios: 'pencil', android: 'edit', web: 'edit' }}
              size={16}
              tintColor="#655D50"
            />
          </Pressable>
        ) : null}
        {onDelete ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Delete ${name}`}
            accessibilityHint="Removes this item from your wardrobe"
            accessibilityState={{ disabled: isDeleting }}
            disabled={isDeleting}
            onPress={onDelete}
            style={({ pressed }) => [
              styles.deleteButton,
              pressed && !isDeleting && styles.deleteButtonPressed,
            ]}
          >
            <SymbolView
              name={{ ios: 'trash', android: 'delete', web: 'delete' }}
              size={16}
              tintColor="#B84A4A"
            />
          </Pressable>
        ) : null}
      </View>
      {onPress ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${name}. ${description}`}
          accessibilityHint="Opens item details"
          onPress={onPress}
          style={({ pressed }) => [
            styles.itemDetails,
            pressed && styles.itemDetailsPressed,
          ]}
        >
          {itemDetails}
        </Pressable>
      ) : (
        <View style={styles.itemDetails}>{itemDetails}</View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 320,
    maxWidth: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E8E1D5',
    backgroundColor: '#FFFEFC',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  titleRow: {
    width: '100%',
    minHeight: 36,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  editButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 17,
    backgroundColor: '#F0ECE4',
  },
  editButtonPressed: {
    opacity: 0.7,
  },
  deleteButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 17,
    backgroundColor: '#FCEBE8',
  },
  deleteButtonPressed: {
    opacity: 0.7,
  },
  itemDetails: {
    width: '100%',
    alignItems: 'center',
    gap: 12,
  },
  itemDetailsPressed: {
    opacity: 0.9,
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 14,
    backgroundColor: '#F0ECE4',
  },
  name: {
    flex: 1,
    color: '#2E2B26',
    fontSize: 20,
    lineHeight: 24,
    fontWeight: '700',
  },
  description: {
    alignSelf: 'stretch',
    color: '#716B61',
    fontSize: 14,
    lineHeight: 20,
  },
});
