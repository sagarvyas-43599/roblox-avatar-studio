import React, { createContext, useContext, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CatalogItem, catalogItems, startingAvatars } from '../data/catalog';

export type AvatarLook = {
  id: string;
  name: string;
  emoji: string;
  tone: string;
  equippedItemId?: string;
  equippedItemIds?: string[];
};

type AppContextValue = {
  avatars: AvatarLook[];
  activeAvatarId: string;
  favoriteIds: string[];
  activeAvatar: AvatarLook;
  isHydrated: boolean;
  storageError: string | null;
  toggleFavorite: (itemId: string) => void;
  selectAvatar: (avatarId: string) => void;
  addAvatar: (avatar: Omit<AvatarLook, 'id'>) => void;
  updateAvatar: (avatarId: string, updates: Pick<AvatarLook, 'name' | 'emoji' | 'tone'>) => void;
  removeAvatar: (avatarId: string) => void;
  equipItem: (item: CatalogItem) => void;
};

const AppContext = createContext<AppContextValue | null>(null);
const STORAGE_KEY = 'avatar-studio-state-v1';

export function getEquippedItemIds(
  avatar: Pick<AvatarLook, 'equippedItemId' | 'equippedItemIds'>,
): string[] {
  return avatar.equippedItemIds ?? (avatar.equippedItemId ? [avatar.equippedItemId] : []);
}

type StoredState = {
  avatars: AvatarLook[];
  activeAvatarId: string;
  favoriteIds: string[];
};

function isStoredState(value: unknown): value is StoredState {
  if (!value || typeof value !== 'object') return false;
  const stored = value as Partial<StoredState>;
  return (
    Array.isArray(stored.avatars) &&
    stored.avatars.length > 0 &&
    stored.avatars.every(
      (avatar) =>
        avatar !== null &&
        typeof avatar === 'object' &&
        typeof avatar.id === 'string' &&
        typeof avatar.name === 'string' &&
        typeof avatar.emoji === 'string' &&
        typeof avatar.tone === 'string' &&
        (avatar.equippedItemId === undefined || typeof avatar.equippedItemId === 'string') &&
        (avatar.equippedItemIds === undefined ||
          (Array.isArray(avatar.equippedItemIds) &&
            avatar.equippedItemIds.every((itemId) => typeof itemId === 'string'))),
    ) &&
    typeof stored.activeAvatarId === 'string' &&
    stored.avatars.some((avatar) => avatar.id === stored.activeAvatarId) &&
    Array.isArray(stored.favoriteIds) &&
    stored.favoriteIds.every((id) => typeof id === 'string')
  );
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [avatars, setAvatars] = useState<AvatarLook[]>(startingAvatars);
  const [activeAvatarId, setActiveAvatarId] = useState(startingAvatars[0].id);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [canPersist, setCanPersist] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);

  const activeAvatar = avatars.find((avatar) => avatar.id === activeAvatarId) ?? avatars[0];

  React.useEffect(() => {
    let isMounted = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!isMounted) return;
        if (raw) {
          const parsed: unknown = JSON.parse(raw);
          if (!isStoredState(parsed)) {
            throw new Error('Stored avatar studio data has an invalid shape.');
          }
          setAvatars(parsed.avatars);
          setActiveAvatarId(parsed.activeAvatarId);
          setFavoriteIds(parsed.favoriteIds);
        }
        setCanPersist(true);
        setIsHydrated(true);
      })
      .catch((error: unknown) => {
        console.error('Could not load saved avatar studio data.', error);
        if (isMounted) {
          setStorageError('Saved looks could not be loaded. Your current changes may not persist.');
          setIsHydrated(true);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  React.useEffect(() => {
    if (!canPersist) return;
    const storedState: StoredState = { avatars, activeAvatarId, favoriteIds };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(storedState))
      .then(() => setStorageError(null))
      .catch((error: unknown) => {
        console.error('Could not save avatar studio data.', error);
        setStorageError('Your latest changes could not be saved on this device.');
      });
  }, [activeAvatarId, avatars, canPersist, favoriteIds]);

  const value = useMemo<AppContextValue>(
    () => ({
      avatars,
      activeAvatarId,
      favoriteIds,
      activeAvatar,
      isHydrated,
      storageError,
      toggleFavorite: (itemId) =>
        setFavoriteIds((current) =>
          current.includes(itemId) ? current.filter((id) => id !== itemId) : [...current, itemId],
        ),
      selectAvatar: setActiveAvatarId,
      addAvatar: (avatar) => {
        const id = `look-${Date.now()}`;
        setAvatars((current) => [...current, { ...avatar, id }]);
        setActiveAvatarId(id);
      },
      updateAvatar: (avatarId, updates) =>
        setAvatars((current) =>
          current.map((avatar) => (avatar.id === avatarId ? { ...avatar, ...updates } : avatar)),
        ),
      removeAvatar: (avatarId) => {
        if (avatars.length <= 1 || !avatars.some((avatar) => avatar.id === avatarId)) return;
        const remainingAvatars = avatars.filter((avatar) => avatar.id !== avatarId);
        setAvatars(remainingAvatars);
        if (activeAvatarId === avatarId) setActiveAvatarId(remainingAvatars[0].id);
      },
      equipItem: (item) =>
        setAvatars((current) =>
          current.map((avatar) => {
            if (avatar.id !== activeAvatarId) return avatar;
            const remainingItemIds = getEquippedItemIds(avatar).filter((itemId) => {
              const equippedItem = catalogItems.find((catalogItem) => catalogItem.id === itemId);
              return equippedItem?.category !== item.category;
            });
            return {
              ...avatar,
              equippedItemId: undefined,
              equippedItemIds: [...remainingItemIds, item.id],
            };
          }),
        ),
    }),
    [activeAvatar, activeAvatarId, avatars, favoriteIds, isHydrated, storageError],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppState() {
  const value = useContext(AppContext);
  if (!value) {
    throw new Error('useAppState must be used inside AppProvider');
  }
  return value;
}
