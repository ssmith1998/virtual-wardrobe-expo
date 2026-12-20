
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type WardrobeItemDetails = {
  name: string;
  imageUrl: string;
  description: string;
};

type AppWardrobeItemModalProps = {
  visible: boolean;
  onClose: () => void;
  item: WardrobeItemDetails;
};

export default function AppWardrobeItemModal({
  visible,
  onClose,
  item,
}: AppWardrobeItemModalProps) {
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
          <Text style={styles.modalTitle}>{item.name}</Text>
          <Image
            accessibilityLabel={`${item.name} image`}
            source={{ uri: item.imageUrl }}
            style={styles.modalImage}
          />
          <Text style={styles.modalDescription}>{item.description}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Close details for ${item.name}`}
            onPress={onClose}
            style={({ pressed }) => [
              styles.closeButton,
              pressed && styles.closeButtonPressed,
            ]}
          >
            <Text style={styles.closeButtonText}>Close</Text>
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
    backgroundColor: 'rgba(20, 24, 30, 0.65)',
  },
  modalScrollView: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '90%',
    borderRadius: 20,
    backgroundColor: '#343a40',
  },
  modalContent: {
    padding: 20,
  },
  modalTitle: {
    marginBottom: 16,
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
  },
  modalImage: {
    width: '100%',
    height: 260,
    marginBottom: 16,
    borderRadius: 14,
    backgroundColor: '#454c54',
  },
  modalDescription: {
    color: '#c4c9cf',
    fontSize: 16,
    lineHeight: 22,
  },
  closeButton: {
    minHeight: 48,
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    backgroundColor: '#ffd33d',
  },
  closeButtonPressed: {
    opacity: 0.8,
  },
  closeButtonText: {
    color: '#25292e',
    fontSize: 16,
    fontWeight: '700',
  },
});
    