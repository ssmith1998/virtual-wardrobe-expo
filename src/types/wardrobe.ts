export type WardrobeItem = {
  id: string;
  name: string;
  imageUrl: string;
  description: string;
};

export type WardrobeItemUpdate = Omit<WardrobeItem, 'id'>;

export type WardrobeImageUpload = {
  uri: string;
  fileName?: string | null;
  mimeType?: string | null;
  file?: File;
};

export type WardrobeItemForm = {
  name: string;
  description: string;
  image: WardrobeImageUpload | null;
};
