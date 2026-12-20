import { Image, Pressable, StyleSheet, Text } from 'react-native';

type AppWardrobeItemProps = {
  name: string;
  imageUrl: string;
  description: string;
  onPress: () => void;
};

export default function AppWardrobeItem({ name, imageUrl, description, onPress }: AppWardrobeItemProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name}. ${description}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Text style={styles.name} numberOfLines={1}>
        {name}
      </Text>
      <Image source={{ uri: imageUrl }} style={styles.image} />
      <Text style={styles.description} numberOfLines={2}>
        {description}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 320,
    maxWidth: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#454c54',
    backgroundColor: '#343a40',
  },
  pressed: {
    opacity: 0.75,
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 10,
    backgroundColor: '#454c54',
  },
  name: {
    alignSelf: 'stretch',
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  description: {
    alignSelf: 'stretch',
    color: '#c4c9cf',
    fontSize: 14,
    lineHeight: 20,
  },
});
