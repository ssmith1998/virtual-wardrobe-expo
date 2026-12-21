import { useState, type ReactNode } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

type AppCarouselProps<T> = {
  data: T[];
  keyExtractor: (item: T) => string;
  renderItem: (item: T) => ReactNode;
};

export default function AppCarousel<T>({
  data,
  keyExtractor,
  renderItem,
}: AppCarouselProps<T>) {
  const [carouselWidth, setCarouselWidth] = useState(0);
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const showsNextItem = data.length > 1;
  const itemWidth = showsNextItem ? carouselWidth * 0.84 : carouselWidth;
  const itemSpacing = showsNextItem ? 8 : 0;
  const snapInterval = itemWidth + itemSpacing;
  const sideInset = showsNextItem ? (carouselWidth - itemWidth) / 2 : 0;

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        horizontal
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        style={styles.carousel}
        contentContainerStyle={{ paddingHorizontal: sideInset }}
        keyExtractor={keyExtractor}
        snapToAlignment="start"
        snapToInterval={carouselWidth > 0 ? snapInterval : undefined}
        onLayout={(event) => setCarouselWidth(event.nativeEvent.layout.width)}
        onMomentumScrollEnd={(event) => {
          if (snapInterval > 0) {
            setActiveItemIndex(
              Math.round(event.nativeEvent.contentOffset.x / snapInterval)
            );
          }
        }}
        renderItem={({ item, index }) => (
          <View
            style={[
              styles.carouselItem,
              {
                width: itemWidth,
                marginRight: index < data.length - 1 ? itemSpacing : 0,
              },
            ]}
          >
            {renderItem(item)}
          </View>
        )}
      />
      {data.length > 1 && (
        <View
          accessibilityLabel={`Item ${activeItemIndex + 1} of ${data.length}`}
          accessible
          style={styles.pageIndicator}
        >
          {data.map((item, index) => (
            <View
              key={keyExtractor(item)}
              style={[
                styles.pageDot,
                index === activeItemIndex && styles.activePageDot,
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
  },
  carousel: {
    width: '100%',
    height: 360,
    flexGrow: 0,
  },
  carouselItem: {
    height: 360,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 10,
    marginBottom: 12,
  },
  pageDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D8D1C5',
  },
  activePageDot: {
    width: 20,
    backgroundColor: '#D9A92F',
  },
});
