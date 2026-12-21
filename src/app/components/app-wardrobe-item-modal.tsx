
import { useEffect, useState } from 'react';
import {
    Image,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import type { WardrobeItem } from '../../types/wardrobe';

type AppWardrobeItemModalProps = {
  visible: boolean;
  onClose: () => void;
  item: WardrobeItem;
  startInEditMode: boolean;
  onSave: (item: WardrobeItem) => Promise<void>;
};

export default function AppWardrobeItemModal({
  visible,
  onClose,
  item,
  startInEditMode,
  onSave,
}: AppWardrobeItemModalProps) {
  const [isEditing, setIsEditing] = useState(startInEditMode);
  const [isSaving, setIsSaving] = useState(false);
  const [name, setName] = useState(item.name);
  const [imageUrl, setImageUrl] = useState(item.imageUrl);
  const [description, setDescription] = useState(item.description);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setIsEditing(startInEditMode);
    setName(item.name);
    setImageUrl(item.imageUrl);
    setDescription(item.description);
    setErrorMessage(null);
  }, [item, startInEditMode]);

  const handleSave = async () => {
    const updatedItem = {
      ...item,
      name: name?.trim(),
      imageUrl: imageUrl?.trim(),
      description: description?.trim(),
    };

    if (!updatedItem.name || !updatedItem.imageUrl) {
      setErrorMessage('Name and image URL are required.');
      return;
    }

    setIsSaving(true);
    setErrorMessage(null);

    try {
      await onSave(updatedItem);
    } catch (error: unknown) {
      console.error('Failed to update wardrobe item:', error);
      setErrorMessage('Could not save changes. Please try again.');
      setIsSaving(false);
      return;
    }

    setIsSaving(false);
    onClose();
  };

  const previewImageUrl = imageUrl.trim();

  return (
    <Modal
      animationType="slide"
      onRequestClose={onClose}
      transparent
      visible={visible}
    >
      <View style={styles.modalOverlay}>
        <ScrollView
          contentContainerStyle={styles.modalContent}
          showsVerticalScrollIndicator={false}
          style={styles.modalScrollView}
        >
          <Text style={styles.modalTitle}>
            {isEditing ? 'Edit wardrobe item' : item.name}
          </Text>
          {previewImageUrl ? (
            <Image
              accessibilityLabel={`${name} image`}
              source={{ uri: previewImageUrl }}
              style={styles.modalImage}
            />
          ) : (
            <View style={[styles.modalImage, styles.imagePlaceholder]}>
              <Text style={styles.imagePlaceholderText}>Add an image URL</Text>
            </View>
          )}
          {isEditing ? (
            <View style={styles.form}>
              <Text style={styles.fieldLabel}>Item name</Text>
              <TextInput
                accessibilityLabel="Item name"
                editable={!isSaving}
                onChangeText={setName}
                placeholder="Item name"
                style={styles.input}
                value={name}
              />
              <Text style={styles.fieldLabel}>Image URL</Text>
              <TextInput
                accessibilityLabel="Image URL"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isSaving}
                onChangeText={setImageUrl}
                placeholder="https://..."
                style={styles.input}
                value={imageUrl}
              />
              <Text style={styles.fieldLabel}>Description</Text>
              <TextInput
                accessibilityLabel="Description"
                editable={!isSaving}
                multiline
                onChangeText={setDescription}
                placeholder="Add a description"
                style={[styles.input, styles.descriptionInput]}
                textAlignVertical="top"
                value={description}
              />
            </View>
          ) : (
            <Text style={styles.modalDescription}>{item.description}</Text>
          )}
          {errorMessage ? (
            <Text style={styles.errorMessage}>{errorMessage}</Text>
          ) : null}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isEditing ? 'Save wardrobe item changes' : 'Edit wardrobe item'
            }
            accessibilityState={{ disabled: isSaving }}
            disabled={isSaving}
            onPress={() => {
              if (isEditing) {
                void handleSave();
              } else {
                setIsEditing(true);
              }
            }}
            style={({ pressed }) => [
              styles.closeButton,
              pressed && !isSaving && styles.closeButtonPressed,
            ]}
          >
            <Text style={styles.closeButtonText}>
              {isSaving
                ? 'Saving...'
                : isEditing
                  ? 'Save changes'
                  : 'Edit item'}
            </Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            disabled={isSaving}
            onPress={onClose}
            style={({ pressed }) => [
              styles.cancelButton,
              pressed && !isSaving && styles.closeButtonPressed,
            ]}
          >
            <Text style={styles.cancelButtonText}>
              {isEditing ? 'Cancel' : 'Close'}
            </Text>
          </Pressable>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: 'rgba(35, 31, 24, 0.42)',
  },
  modalScrollView: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '90%',
    borderRadius: 20,
    backgroundColor: '#FFFEFC',
  },
  modalContent: {
    padding: 20,
  },
  modalTitle: {
    marginBottom: 16,
    color: '#2E2B26',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
  },
  modalImage: {
    width: '100%',
    height: 260,
    borderRadius: 14,
    backgroundColor: '#F0ECE4',
  },
  imagePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePlaceholderText: {
    color: '#716B61',
    fontSize: 14,
  },
  form: {
    gap: 8,
    marginTop: 16,
  },
  fieldLabel: {
    marginTop: 4,
    color: '#2E2B26',
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    minHeight: 48,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#E8E1D5',
    borderRadius: 12,
    backgroundColor: '#F7F4ED',
    color: '#2E2B26',
    fontSize: 16,
  },
  descriptionInput: {
    minHeight: 96,
  },
  modalDescription: {
    marginTop: 16,
    color: '#716B61',
    fontSize: 16,
    lineHeight: 22,
  },
  errorMessage: {
    marginTop: 12,
    color: '#B84A4A',
    fontSize: 14,
    lineHeight: 20,
  },
  closeButton: {
    minHeight: 48,
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    backgroundColor: '#E8BC4A',
  },
  closeButtonPressed: {
    opacity: 0.8,
  },
  closeButtonText: {
    color: '#2E2B26',
    fontSize: 16,
    fontWeight: '700',
  },
  cancelButton: {
    minHeight: 44,
    marginTop: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
  },
  cancelButtonText: {
    color: '#716B61',
    fontSize: 15,
    fontWeight: '600',
  },
});
    