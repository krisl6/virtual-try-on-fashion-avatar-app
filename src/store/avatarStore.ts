import { create } from 'zustand';
import { Avatar, ClothingItem, SavedOutfit, PersonalizationSetting } from '../types';

interface AvatarState {
  avatars: Avatar[];
  selectedAvatar: Avatar | null;
  uploadedClothing: ClothingItem[];
  savedOutfits: SavedOutfit[];
  personalization: PersonalizationSetting | null;
  selectAvatar: (avatar: Avatar) => void;
  uploadClothing: (file: File) => Promise<void>;
  saveOutfit: (name: string) => void;
  updatePersonalization: (settings: Partial<PersonalizationSetting>) => void;
}

// Sample avatars
const sampleAvatars: Avatar[] = [
  {
    id: '1',
    name: 'Sophia',
    imageUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800',
    skinTone: 'light',
    hairstyle: 'long',
    bodyType: 'slim',
  },
  {
    id: '2',
    name: 'Maya',
    imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800',
    skinTone: 'medium',
    hairstyle: 'medium',
    bodyType: 'athletic',
  },
  {
    id: '3',
    name: 'Zara',
    imageUrl: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=800',
    skinTone: 'dark',
    hairstyle: 'short',
    bodyType: 'curvy',
  },
];

// Sample clothing items
const sampleClothing: ClothingItem[] = [
  {
    id: '1',
    userId: '1',
    imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600',
    name: 'White Summer Dress',
    category: 'dress',
    uploadedAt: new Date().toISOString(),
  },
  {
    id: '2',
    userId: '1',
    imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600',
    name: 'Denim Jacket',
    category: 'outerwear',
    uploadedAt: new Date().toISOString(),
  },
];

export const useAvatarStore = create<AvatarState>((set, get) => ({
  avatars: sampleAvatars,
  selectedAvatar: null,
  uploadedClothing: sampleClothing,
  savedOutfits: [],
  personalization: null,
  
  selectAvatar: (avatar) => {
    set({ selectedAvatar: avatar });
  },
  
  uploadClothing: async (file) => {
    // Simulate upload
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newItem: ClothingItem = {
      id: Date.now().toString(),
      userId: '1',
      imageUrl: URL.createObjectURL(file),
      name: file.name,
      category: 'top',
      uploadedAt: new Date().toISOString(),
    };
    set(state => ({ uploadedClothing: [...state.uploadedClothing, newItem] }));
  },
  
  saveOutfit: (name) => {
    const { selectedAvatar, uploadedClothing } = get();
    if (!selectedAvatar) return;
    
    const newOutfit: SavedOutfit = {
      id: Date.now().toString(),
      userId: '1',
      avatarId: selectedAvatar.id,
      clothingItemIds: uploadedClothing.map(c => c.id),
      name,
      createdAt: new Date().toISOString(),
    };
    set(state => ({ savedOutfits: [...state.savedOutfits, newOutfit] }));
  },
  
  updatePersonalization: (settings) => {
    set(state => ({
      personalization: state.personalization 
        ? { ...state.personalization, ...settings }
        : {
            id: Date.now().toString(),
            userId: '1',
            avatarId: state.selectedAvatar?.id || '',
            skinTone: 'medium',
            hairstyle: 'medium',
            backgroundScene: 'studio',
            ...settings,
          }
    }));
  },
}));
