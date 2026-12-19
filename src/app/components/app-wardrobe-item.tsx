import { Image, Pressable, StyleSheet, Text, View, type ImageSourcePropType } from 'react-native';

type AppWardrobeItemProps = {
  name: string;
  image: ImageSourcePropType;
  description: string;
  onPress: () => void;
};

export default function AppWardrobeItem({ name, image, description, onPress }: AppWardrobeItemProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name}. ${description}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image source={image} style={styles.image} />
      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {description}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 320,
    maxWidth: '100%',
    minHeight: 112,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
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
    width: 76,
    height: 88,
    borderRadius: 10,
    backgroundColor: '#454c54',
  },
  details: {
    flex: 1,
    gap: 6,
  },
  name: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  description: {
    color: '#c4c9cf',
    fontSize: 14,
    lineHeight: 20,
  },
});
