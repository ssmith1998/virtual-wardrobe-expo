import * as ImagePicker from 'expo-image-picker';
import type { ImagePickerAsset } from 'expo-image-picker';
import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { WardrobeItem } from '../../types/wardrobe';
import AppCarousel from '../components/app-carousel';
import AppWardrobeItem from '../components/app-wardrobe-item';
import { endpoints } from '../services/endpoints';

export default function DiscoverScreen() {
  const [prompt, setPrompt] = useState('');
  const [selectedImages, setSelectedImages] = useState<ImagePickerAsset[]>([]);
  const [results, setResults] = useState<WardrobeItem[] | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPickingImage, setIsPickingImage] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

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
        allowsMultipleSelection: true,
        quality: 0.85,
      });

      if (!result.canceled && result.assets.length > 0) {
        setSelectedImages(result.assets);
      }
    } catch (error: unknown) {
      console.error('Failed to select Discover image:', error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Could not open your photos. Please try again.'
      );
    } finally {
      setIsPickingImage(false);
    }
  };

  const handleSearch = async () => {
    const searchPrompt = prompt.trim();
    if (!searchPrompt) {
      setErrorMessage('Enter what you are looking for.');
      return;
    }
    if (selectedImages.length === 0) {
      setErrorMessage('Choose at least one image from your phone.');
      return;
    }

    setIsSearching(true);
    setErrorMessage(null);

    try {
      const { data } = await endpoints.recommendOutfits(
        searchPrompt,
        selectedImages
      );
      setResults(data);
    } catch (error: unknown) {
      console.error('Failed to get Discover recommendations:', error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Could not get recommendations. Please try again.'
      );
    } finally {
      setIsSearching(false);
    }
  };

  if (results !== null) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.resultsHeader}>
          <View>
            <Text style={styles.title}>Your matches</Text>
            <Text style={styles.subtitle}>Based on your search</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => setResults(null)}
            style={({ pressed }) => [
              styles.secondaryButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.secondaryButtonText}>New search</Text>
          </Pressable>
        </View>
        {results.length > 0 ? (
          <AppCarousel
            data={results}
            keyExtractor={(item) => item.id}
            renderItem={(item) => (
              <AppWardrobeItem
                name={item.name}
                imageUrl={item.imageUrl}
                description={item.description}
              />
            )}
          />
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateTitle}>No matches found</Text>
            <Text style={styles.emptyStateText}>
              Try a different description or image.
            </Text>
          </View>
        )}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.formContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Discover</Text>
        <Text style={styles.subtitle}>
          Describe what you are looking for and add a reference image.
        </Text>

        <Text style={styles.fieldLabel}>What are you looking for?</Text>
        <TextInput
          accessibilityLabel="What are you looking for?"
          editable={!isSearching && !isPickingImage}
          multiline
          onChangeText={(value) => {
            setPrompt(value);
            setErrorMessage(null);
          }}
          placeholder="Describe an item or outfit..."
          style={[styles.input, styles.promptInput]}
          textAlignVertical="top"
          value={prompt}
        />
        <Text style={styles.voiceStatus}>
          Use the microphone on your phone keyboard to dictate.
        </Text>

        <Text style={styles.fieldLabel}>Reference image</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            selectedImages.length > 0
              ? 'Choose different images from your phone'
              : 'Choose images from your phone'
          }
          accessibilityState={{
            disabled: isSearching || isPickingImage,
          }}
          disabled={isSearching || isPickingImage}
          onPress={() => {
            void handlePickImage();
          }}
          style={({ pressed }) => [
            styles.imagePicker,
            pressed && !isSearching && !isPickingImage && styles.buttonPressed,
          ]}
        >
          {selectedImages.length > 0 ? (
            <Image
              accessibilityLabel={`Preview of ${selectedImages.length} selected ${
                selectedImages.length === 1 ? 'image' : 'images'
              }`}
              resizeMode="cover"
              source={{ uri: selectedImages[0].uri }}
              style={styles.imagePreview}
            />
          ) : (
            <View style={[styles.imagePreview, styles.imagePlaceholder]}>
              <Text style={styles.imagePlaceholderText}>Choose photos</Text>
            </View>
          )}
          <View style={styles.imagePickerText}>
            <Text style={styles.imagePickerTitle}>
              {isPickingImage
                ? 'Opening photos...'
                : selectedImages.length > 1
                  ? `${selectedImages.length} photos selected`
                  : selectedImages.length === 1
                    ? selectedImages[0].fileName ?? '1 photo selected'
                    : 'Select photos'}
            </Text>
            <Text style={styles.imagePickerSubtitle}>
              {selectedImages.length > 0
                ? 'Tap to replace selection'
                : 'Choose multiple photos from your phone'}
            </Text>
          </View>
        </Pressable>

        {errorMessage ? (
          <View style={styles.errorBanner}>
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        ) : null}

        <Pressable
          accessibilityRole="button"
          accessibilityState={{
            disabled: isSearching || isPickingImage,
          }}
          disabled={isSearching || isPickingImage}
          onPress={() => {
            void handleSearch();
          }}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && !isSearching && styles.buttonPressed,
            (isSearching || isPickingImage) && styles.buttonDisabled,
          ]}
        >
          {isSearching ? (
            <ActivityIndicator color="#2E2B26" />
          ) : (
            <Text style={styles.primaryButtonText}>Find items</Text>
          )}
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F4ED',
  },
  formContent: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    padding: 24,
  },
  title: {
    color: '#2E2B26',
    fontSize: 30,
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 6,
    color: '#716B61',
    fontSize: 15,
    lineHeight: 21,
  },
  fieldLabel: {
    marginTop: 22,
    marginBottom: 8,
    color: '#2E2B26',
    fontSize: 15,
    fontWeight: '600',
  },
  input: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E8E1D5',
    borderRadius: 12,
    backgroundColor: '#FFFEFC',
    color: '#2E2B26',
    fontSize: 16,
  },
  promptInput: {
    minHeight: 104,
  },
  voiceStatus: {
    marginTop: 8,
    color: '#716B61',
    fontSize: 13,
  },
  imagePicker: {
    minHeight: 104,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E8E1D5',
    borderRadius: 14,
    backgroundColor: '#FFFEFC',
  },
  imagePreview: {
    width: 84,
    height: 84,
    borderRadius: 10,
    backgroundColor: '#F0ECE4',
  },
  imagePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePlaceholderText: {
    color: '#716B61',
    fontSize: 13,
  },
  imagePickerText: {
    flex: 1,
    gap: 4,
  },
  imagePickerTitle: {
    color: '#2E2B26',
    fontSize: 15,
    fontWeight: '600',
  },
  imagePickerSubtitle: {
    color: '#716B61',
    fontSize: 13,
  },
  errorBanner: {
    marginTop: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#E8BDB8',
    borderRadius: 10,
    backgroundColor: '#FCEBE8',
  },
  errorText: {
    color: '#9F3028',
    fontSize: 14,
    lineHeight: 20,
  },
  primaryButton: {
    minHeight: 50,
    marginTop: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    backgroundColor: '#E8BC4A',
  },
  primaryButtonText: {
    color: '#2E2B26',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    minHeight: 42,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#F0ECE4',
  },
  secondaryButtonText: {
    color: '#655D50',
    fontSize: 14,
    fontWeight: '600',
  },
  buttonPressed: {
    opacity: 0.75,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 16,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyStateTitle: {
    color: '#2E2B26',
    fontSize: 20,
    fontWeight: '700',
  },
  emptyStateText: {
    marginTop: 8,
    color: '#716B61',
    fontSize: 15,
    textAlign: 'center',
  },
});
