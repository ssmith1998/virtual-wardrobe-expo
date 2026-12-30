
import type { ImagePickerAsset } from 'expo-image-picker';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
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
import type { WardrobeItemForm, WardrobeItemUpdate } from '../../types/wardrobe';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function getErrorMessage(error: unknown, fallback: string): string {
  if (!isRecord(error)) {
    return fallback;
  }

  const response = isRecord(error.response) ? error.response : null;
  const responseData = response?.data;
  if (isRecord(responseData)) {
    const candidate =
      responseData.message ?? responseData.error ?? responseData.detail;
    if (typeof candidate === 'string' && candidate.trim()) {
      return candidate.trim();
    }
    if (
      isRecord(candidate) &&
      typeof candidate.message === 'string' &&
      candidate.message.trim()
    ) {
      return candidate.message.trim();
    }
  } else if (typeof responseData === 'string') {
    const message = responseData.trim();
    if (message && message.length <= 240 && !message.startsWith('<')) {
      return message;
    }
  }

  if (typeof response?.status === 'number') {
    return `${fallback} (HTTP ${response.status}).`;
  }
  if (typeof error.message === 'string' && error.message.trim()) {
    return error.message.trim();
  }
  return fallback;
}

type AppWardrobeItemModalProps = {
  visible: boolean;
  onClose: () => void;
  item: WardrobeItemUpdate;
  mode: 'view' | 'edit' | 'create';
  onSave: (item: WardrobeItemForm) => Promise<void>;
};

export default function AppWardrobeItemModal({
  visible,
  onClose,
  item,
  mode,
  onSave,
}: AppWardrobeItemModalProps) {
  const [isEditing, setIsEditing] = useState(mode !== 'view');
  const [isSaving, setIsSaving] = useState(false);
  const [isPickingImage, setIsPickingImage] = useState(false);
  const [name, setName] = useState(item.name);
  const [description, setDescription] = useState(item.description);
  const [selectedImage, setSelectedImage] = useState<ImagePickerAsset | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handlePickImage = async () => {
    setIsPickingImage(true);
    setErrorMessage(null);

    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        setErrorMessage('Photo library access is required to choose an image.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 0.85,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedImage(result.assets[0]);
      }
    } catch (error: unknown) {
      console.error('Failed to select wardrobe image:', error);
      setErrorMessage(
        getErrorMessage(error, 'Could not open your photos. Please try again.')
      );
    } finally {
      setIsPickingImage(false);
    }
  };

  const handleSave = async () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      setErrorMessage('An item name is required.');
      return;
    }
    if (mode === 'create' && !selectedImage) {
      setErrorMessage('Choose an image from your phone to add this item.');
      return;
    }

    setIsSaving(true);
    setErrorMessage(null);

    try {
      await onSave({
        name: trimmedName,
        description: description.trim(),
        image: selectedImage,
      });
    } catch (error: unknown) {
      console.error('Failed to save wardrobe item:', error);
      setErrorMessage(
        getErrorMessage(error, 'Could not save the item. Please try again.')
      );
      setIsSaving(false);
      return;
    }

    setIsSaving(false);
    onClose();
  };

  const previewImageUrl = selectedImage?.uri ?? item.imageUrl.trim();
  const imagePreview = previewImageUrl ? (
    <Image
      accessibilityLabel={`${name} image`}
      source={{ uri: previewImageUrl }}
      style={styles.modalImage}
    />
  ) : (
    <View style={[styles.modalImage, styles.imagePlaceholder]}>
      <Text style={styles.imagePlaceholderText}>
        {isEditing ? 'Tap to choose an image' : 'No image available'}
      </Text>
    </View>
  );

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
            {mode === 'create'
              ? 'Add wardrobe item'
              : isEditing
                ? 'Edit wardrobe item'
                : item.name}
          </Text>
          {isEditing ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                previewImageUrl
                  ? 'Choose a different image from your phone'
                  : 'Choose an image from your phone'
              }
              accessibilityState={{
                disabled: isSaving || isPickingImage,
              }}
              disabled={isSaving || isPickingImage}
              onPress={() => {
                void handlePickImage();
              }}
              style={styles.imagePreviewButton}
            >
              {imagePreview}
              {previewImageUrl ? (
                <View pointerEvents="none" style={styles.imagePickerHint}>
                  <Text style={styles.imagePickerHintText}>
                    {isPickingImage ? 'Opening photos...' : 'Tap to change'}
                  </Text>
                </View>
              ) : null}
            </Pressable>
          ) : (
            imagePreview
          )}
          {isEditing ? (
            <View style={styles.form}>
              <Text style={styles.fieldLabel}>Item name</Text>
              <TextInput
                accessibilityLabel="Item name"
                editable={!isSaving && !isPickingImage}
                onChangeText={setName}
                placeholder="Item name"
                style={styles.input}
                value={name}
              />
              <Text style={styles.fieldLabel}>Description</Text>
              <TextInput
                accessibilityLabel="Description"
                editable={!isSaving && !isPickingImage}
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
            <View style={styles.errorBanner}>
              <Text style={styles.errorMessage}>{errorMessage}</Text>
            </View>
          ) : null}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isEditing
                ? mode === 'create'
                  ? 'Create wardrobe item'
                  : 'Save wardrobe item changes'
                : 'Edit wardrobe item'
            }
            accessibilityState={{ disabled: isSaving }}
            disabled={isSaving || isPickingImage}
            onPress={() => {
              if (isEditing) {
                void handleSave();
              } else {
                setIsEditing(true);
              }
            }}
            style={({ pressed }) => [
              styles.closeButton,
              pressed && !isSaving && !isPickingImage &&
                styles.closeButtonPressed,
            ]}
          >
            <Text style={styles.closeButtonText}>
              {isSaving
                ? 'Saving...'
                : isEditing
                  ? mode === 'create'
                    ? 'Add item'
                    : 'Save changes'
                  : 'Edit item'}
            </Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            disabled={isSaving || isPickingImage}
            onPress={onClose}
            style={({ pressed }) => [
              styles.cancelButton,
              pressed && !isSaving && !isPickingImage &&
                styles.closeButtonPressed,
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
  imagePreviewButton: {
    position: 'relative',
  },
  imagePickerHint: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(46, 43, 38, 0.72)',
  },
  imagePickerHintText: {
    color: '#FFFEFC',
    fontSize: 13,
    fontWeight: '600',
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
  errorBanner: {
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#E8BDB8',
    borderRadius: 10,
    backgroundColor: '#FCEBE8',
  },
  errorMessage: {
    color: '#9F3028',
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
    