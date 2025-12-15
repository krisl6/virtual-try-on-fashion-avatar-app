export interface User {
  id: string;
  username: string;
  email: string;
  profilePicture?: string;
  createdAt: string;
}

export interface Avatar {
  id: string;
  name: string;
  imageUrl: string;
  skinTone: 'light' | 'medium' | 'dark';
  hairstyle: 'short' | 'medium' | 'long';
  bodyType: 'athletic' | 'curvy' | 'slim';
}

export interface ClothingItem {
  id: string;
  userId: string;
  imageUrl: string;
  name: string;
  category: 'top' | 'bottom' | 'dress' | 'outerwear';
  uploadedAt: string;
}

export interface PersonalizationSetting {
  id: string;
  userId: string;
  avatarId: string;
  skinTone: 'light' | 'medium' | 'dark';
  hairstyle: 'short' | 'medium' | 'long';
  backgroundScene: 'studio' | 'outdoor' | 'urban' | 'minimal';
}

export interface SavedOutfit {
  id: string;
  userId: string;
  avatarId: string;
  clothingItemIds: string[];
  name: string;
  createdAt: string;
  thumbnailUrl?: string;
}
