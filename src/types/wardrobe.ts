export type WardrobeItem = {
  id: string;
  name: string;
  imageUrl: string;
  description: string;
};

export type WardrobeItemUpdate = Omit<WardrobeItem, 'id'>;
