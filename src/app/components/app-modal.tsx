import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

type AppModalProps = {
  visible: boolean;
  title: string;
  message: string;
  onClose: () => void;
  buttonLabel?: string;
};

export default function AppModal({
  visible,
  title,
  message,
  onClose,
  buttonLabel = 'Got it',
}: AppModalProps) {
  return (
    <Modal
      animationType="fade"
      onRequestClose={onClose}
      transparent
      visible={visible}
    >
      <View style={styles.backdrop}>
        <View style={styles.dialog}>
          <View style={styles.icon}>
            <Text style={styles.iconText}>!</Text>
          </View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <Pressable
            accessibilityRole="button"
            onPress={onClose}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>{buttonLabel}</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: 'rgba(20, 24, 30, 0.58)',
  },
  dialog: {
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
    padding: 24,
    borderRadius: 22,
    backgroundColor: '#ffffff',
  },
  icon: {
    width: 48,
    height: 48,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
    backgroundColor: '#fff0ef',
  },
  iconText: {
    color: '#c43d3d',
    fontSize: 24,
    fontWeight: '700',
  },
  title: {
    color: '#25292e',
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  message: {
    marginTop: 8,
    color: '#68717d',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
  button: {
    minHeight: 48,
    width: '100%',
    marginTop: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    backgroundColor: '#ffd33d',
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: '#25292e',
    fontSize: 15,
    fontWeight: '700',
  },
});
