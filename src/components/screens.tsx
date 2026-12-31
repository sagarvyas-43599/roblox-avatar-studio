import React, { useEffect, useMemo, useState } from 'react';
import {
  Animated,
  FlatList,
  Keyboard,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { colors, pageHorizontalPadding } from '../constants/theme';
import {
  avatarEmojis,
  CatalogCategory,
  CatalogItem,
  catalogItems,
  categories,
  emotes,
  skinTones,
} from '../data/catalog';
import {
  AvatarFigure,
  EmoteSilhouette,
  FeatureCardBackdrop,
  GearChainIllustration,
  OutfitShowcase,
  ProductIllustration,
} from './artwork';
import { getEquippedItemIds, useAppState, type AvatarLook } from '../state/AppContext';
import {
  AppFrame,
  AppScroll,
  PrimaryButton,
  ScreenHeader,
  SectionTitle,
  Surface,
  Tag,
  uiStyles,
} from './ui';

const CATEGORY_NAMES = [
  'All',
  ...categories.map((category) => category.name === 'Hair' ? 'Hairstyles' : category.name),
];

const MIN_CALCULATOR_ROBUX = 100;
const MAX_CALCULATOR_ROBUX = 10_000;
const DEVEX_MINIMUM_EARNED_ROBUX = 30_000;
const STANDARD_DEVEX_RATE_USD = 0.0038;
const CALCULATOR_PRESETS = [100, 500, 1000, 2500, 5000, 10000];

function AvatarBadge({ emoji, size = 58 }: { emoji: string; size?: number }) {
  return (
    <View
      style={[
        styles.avatarBadge,
        { width: size, height: size, borderRadius: size / 2, marginBottom: size * 0.02 },
      ]}
    >
      <Text style={{ fontSize: size * 0.62 }}>{emoji}</Text>
    </View>
  );
}

function FeatureCard({
  title,
  subtitle,
  action,
  art,
  colors,
  accentColor,
  actionColor,
  actionBorderColor,
  actionTextShadow,
  onPress,
  wide = false,
}: {
  title: string;
  subtitle: string;
  action: string;
  art: React.ReactNode;
  colors: [string, string];
  accentColor: string;
  actionColor: string;
  actionBorderColor: string;
  actionTextShadow: string;
  onPress: () => void;
  wide?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[
        styles.featureCard,
        { backgroundColor: colors[1], borderColor: accentColor },
        wide && styles.featureCardWide,
      ]}
    >
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <FeatureCardBackdrop
          topColor={colors[0]}
          bottomColor={colors[1]}
          accentColor={accentColor}
        />
      </View>
      <View style={styles.featureCopy}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureSubtitle}>{subtitle}</Text>
        <View style={[
          styles.featureAction,
          { backgroundColor: actionColor, borderColor: actionBorderColor },
        ]}>
          <View pointerEvents="none" style={styles.featureActionSheen} />
          <Text style={[styles.featureActionText, { textShadowColor: actionTextShadow }]}>{action}</Text>
          <Text style={[styles.featureArrow, { textShadowColor: actionTextShadow }]}>›</Text>
        </View>
      </View>
      <View style={[styles.featureArt, wide && styles.featureArtWide]}>{art}</View>
    </Pressable>
  );
}

function CatalogAvatar({
  item,
  width = 106,
  height = 126,
}: {
  item: CatalogItem;
  width?: number;
  height?: number;
}) {
  return (
    <AvatarFigure
      tone="#E6B28A"
      shirtColor={item.avatarTopColor ?? (item.category === 'Pants' ? '#8055D9' : item.colors[0])}
      pantsColor={item.category === 'Pants' || item.category === 'Shoes' ? item.colors[0] : '#28364B'}
      hairColor={item.avatarHairColor ?? (item.category === 'Hair' ? item.colors[0] : '#29223D')}
      hairStyle={item.avatarHairStyle ?? (item.category === 'Hair' ? 'curly' : 'swept')}
      topStyle={item.avatarTopStyle ?? (item.category === 'Shirts' ? 'hoodie' : 'jacket')}
      width={width}
      height={height}
    />
  );
}

function getEquippedCatalogItems(avatar: {
  equippedItemId?: string;
  equippedItemIds?: string[];
}): CatalogItem[] {
  const equippedIds = new Set(getEquippedItemIds(avatar));
  return catalogItems.filter((item) => equippedIds.has(item.id));
}

function AvatarOutfitPreview({
  avatar,
  width = 106,
  height = 132,
}: {
  avatar: {
    tone: string;
    equippedItemId?: string;
    equippedItemIds?: string[];
  };
  width?: number;
  height?: number;
}) {
  const items = getEquippedCatalogItems(avatar);
  const shirt = items.find((item) => item.category === 'Shirts');
  const pants = items.find((item) => item.category === 'Pants');
  const hair = items.find((item) => item.category === 'Hair');

  return (
    <AvatarFigure
      tone={avatar.tone}
      shirtColor={shirt?.avatarTopColor ?? shirt?.colors[0] ?? '#8055D9'}
      pantsColor={pants?.colors[0] ?? '#28364B'}
      hairColor={hair?.avatarHairColor ?? hair?.colors[0] ?? '#29223D'}
      hairStyle={hair?.avatarHairStyle ?? 'swept'}
      topStyle={shirt?.avatarTopStyle ?? (shirt ? 'tee' : 'hoodie')}
      width={width}
      height={height}
    />
  );
}

function CatalogCard({
  item,
  onPress,
  isFavorite,
  onToggleFavorite,
}: {
  item: CatalogItem;
  onPress: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}) {
  return (
    <View style={styles.catalogCard}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`View ${item.name}`}
        onPress={onPress}
        style={styles.catalogArt}
      >
        <View style={[styles.catalogArtGlow, { backgroundColor: item.colors[0] }]} />
        {item.previewMode === 'avatar' ? (
          <CatalogAvatar item={item} />
        ) : (
          <ProductIllustration item={item} width={116} height={120} />
        )}
      </Pressable>
      <View style={styles.catalogInfo}>
        <View style={styles.catalogText}>
          <View style={styles.catalogDivider} />
          <Text numberOfLines={2} style={styles.catalogName}>{item.name}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isFavorite ? `Remove ${item.name} from saved` : `Save ${item.name}`}
          onPress={onToggleFavorite}
          hitSlop={8}
          style={styles.heartButton}
        >
          <Text style={[styles.heartText, isFavorite && styles.heartTextActive]}>
            {isFavorite ? '♥' : '♡'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

function ProductDetails({
  item,
  visible,
  onClose,
}: {
  item: CatalogItem | null;
  visible: boolean;
  onClose: () => void;
}) {
  const { favoriteIds, toggleFavorite, equipItem, activeAvatar } = useAppState();
  if (!item) return null;

  const isFavorite = favoriteIds.includes(item.id);
  const isEquipped = getEquippedItemIds(activeAvatar).includes(item.id);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <SafeAreaView style={styles.modalScrim} edges={['bottom']}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Close item details" />
        <View style={styles.modalCard}>
          <View style={styles.modalHandle} />
          <ScrollView
            style={styles.modalBody}
            contentContainerStyle={styles.modalBodyContent}
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            <View style={[styles.modalArt, { backgroundColor: item.colors[1] }]}>
              {item.previewMode === 'avatar' ? (
                <CatalogAvatar item={item} width={144} height={160} />
              ) : (
                <ProductIllustration item={item} width={144} height={150} />
              )}
            </View>
            <View style={styles.modalTitleRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.modalTitle}>{item.name}</Text>
                <Text style={styles.modalCategory}>{item.category} · Style preview</Text>
              </View>
              <Tag label={item.tag} />
            </View>
            <Text style={styles.modalDescription}>{item.description}</Text>
            <Text style={styles.modalFootnote}>
              Preview this style in your personal avatar studio. This demo does not connect to any game account.
            </Text>
          </ScrollView>
          <View style={styles.modalActions}>
            <PrimaryButton
              label={isEquipped ? '✓ Added to your look' : 'Add to my look'}
              style={isEquipped ? styles.modalAddedAction : undefined}
              onPress={() => {
                if (isEquipped) {
                  onClose();
                  return;
                }
                equipItem(item);
              }}
            />
            <PrimaryButton
              label={isFavorite ? '♥' : '♡'}
              secondary
              onPress={() => toggleFavorite(item.id)}
            />
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

function Screen({
  title,
  subtitle,
  onBack,
  children,
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  children: React.ReactNode;
}) {
  return (
    <AppFrame>
      <ScreenHeader title={title} subtitle={subtitle} onBack={onBack} />
      {children}
    </AppFrame>
  );
}

export function HomeScreen() {
  const { activeAvatar } = useAppState();
  const [coinInfoVisible, setCoinInfoVisible] = useState(false);
  const activeEquippedItems = getEquippedCatalogItems(activeAvatar);
  const equippedShirt = activeEquippedItems.find((item) => item.category === 'Shirts');
  const equippedPants = activeEquippedItems.find((item) => item.category === 'Pants');
  const equippedHair = activeEquippedItems.find((item) => item.category === 'Hair');

  return (
    <AppFrame>
      <AppScroll contentStyle={styles.homeScroll}>
        <View style={styles.homeTop}>
          <View style={styles.homeBrand}>
            <View>
              <Text style={styles.brandTitle}>Clothes &amp; Skin for Roblox</Text>
              <Text style={styles.brandSubtitle}>UNOFFICIAL AVATAR STYLE EXPLORER</Text>
            </View>
          </View>
          <View style={styles.homeActions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Open saved items"
              onPress={() => router.push('/saved')}
              style={styles.savedButton}
            >
              <Text style={styles.savedButtonText}>♡</Text>
            </Pressable>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="RBX Coin balance: 0. Open coin information."
          onPress={() => setCoinInfoVisible(true)}
          style={({ pressed }) => [styles.coinBar, pressed && styles.coinBarPressed]}
        >
          <Text style={styles.coinLabel}>RBX Coin</Text>
          <View style={styles.coinDivider} />
          <View style={styles.coinIcon}><Text style={styles.coinIconText}>⬢</Text></View>
          <Text style={styles.coinAmount}>0</Text>
          <Text style={styles.coinChevron}>›</Text>
        </Pressable>

        <View style={styles.featureGrid}>
          <FeatureCard
            title={'Outfit\nCollection'}
            subtitle="Find your next look"
            action="Browse Outfits"
            art={
              <OutfitShowcase width={154} height={100} />
            }
            colors={['#A13EFF', '#4A0EB9']}
            accentColor="#D34AFF"
            actionColor="#9B26EE"
            actionBorderColor="#F4B4FF"
            actionTextShadow="#4A1178"
            onPress={() => router.push('/outfits')}
          />
          <FeatureCard
            title={'Avatar\nCollection'}
            subtitle="Discover original characters"
            action="View Character"
            art={
              <View style={styles.characterPair}>
                <AvatarFigure
                  tone={activeAvatar.tone}
                  shirtColor={equippedShirt?.colors[0] ?? '#216A58'}
                  pantsColor={equippedPants?.colors[0] ?? '#25324B'}
                  hairColor={equippedHair?.colors[0] ?? '#29223D'}
                  hairStyle={equippedHair?.avatarHairStyle ?? 'spiky'}
                  topStyle={equippedShirt?.avatarTopStyle ?? 'jacket'}
                  width={68}
                  height={114}
                />
                <AvatarFigure
                  tone="#C58D68"
                  shirtColor="#A83E37"
                  pantsColor="#3B2E46"
                  hairStyle="curly"
                  topStyle="hoodie"
                  width={68}
                  height={114}
                />
              </View>
            }
            colors={['#FFD936', '#D98B05']}
            accentColor="#FFE178"
            actionColor="#EBAE17"
            actionBorderColor="#FFF0A0"
            actionTextShadow="#805000"
            onPress={() => router.push('/avatars')}
          />
          <FeatureCard
            title="Emote Collection"
            subtitle="Discover expressive moves"
            action="View Emotes"
            art={
              <View style={styles.bannerFigures}>
                <View style={styles.bannerEmote}>
                  <View style={[styles.bannerEmoteGlow, { backgroundColor: '#FFE045' }]} />
                  <EmoteSilhouette pose="dance" size={84} />
                </View>
                <View style={styles.bannerEmote}>
                  <View style={[styles.bannerEmoteGlow, { backgroundColor: '#FFAC32' }]} />
                  <EmoteSilhouette pose="celebrate" size={72} />
                </View>
              </View>
            }
            colors={['#FF572F', '#C81922']}
            accentColor="#FF6A37"
            actionColor="#F23824"
            actionBorderColor="#FFD336"
            actionTextShadow="#8B1B12"
            wide
            onPress={() => router.push('/emotes')}
          />
          <FeatureCard
            title="Real R$ Converter"
            subtitle="R$ Converter"
            action="Convert Value"
            art={
              <View style={styles.bannerFigures}>
                <View style={styles.converterFigure}>
                  <View style={[styles.bannerEmoteGlow, { backgroundColor: '#49D7FF' }]} />
                  <AvatarFigure tone="#F2C49D" shirtColor="#7738D1" hairStyle="spiky" topStyle="hoodie" width={68} height={104} />
                </View>
                <View style={styles.converterFigure}>
                  <View style={[styles.bannerEmoteGlow, { backgroundColor: '#B7F6FF' }]} />
                  <AvatarFigure tone="#B97D57" shirtColor="#1762B7" hairStyle="curly" topStyle="jacket" width={68} height={104} />
                </View>
              </View>
            }
            colors={['#23BFFF', '#0751D5']}
            accentColor="#48E5FF"
            actionColor="#058DEB"
            actionBorderColor="#9AF3FF"
            actionTextShadow="#064581"
            wide
            onPress={() => router.push('/converter')}
          />
        </View>

        <SectionTitle title="Popular outfits" action="Browse all" onAction={() => router.push('/catalog')} />
        <View style={styles.homeItems}>
          {catalogItems.slice(0, 2).map((item) => (
            <Pressable
              key={item.id}
              onPress={() => router.push(`/catalog?category=${item.category}`)}
              style={styles.homeItem}
            >
              <View style={styles.homeItemArt}><ProductIllustration item={item} width={92} height={92} /></View>
              <Text numberOfLines={1} style={styles.homeItemName}>{item.name}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.disclaimer}>
          Unofficial fan-made style concept. Not affiliated with or endorsed by Roblox.
        </Text>
      </AppScroll>
        <Modal
          visible={coinInfoVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setCoinInfoVisible(false)}
          statusBarTranslucent
        >
          <SafeAreaView style={styles.coinInfoScrim} edges={['top', 'right', 'bottom', 'left']}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close coin information"
              onPress={() => setCoinInfoVisible(false)}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.coinInfoCard}>
              <View style={styles.coinInfoHeader}>
                <View>
                  <Text style={styles.coinInfoEyebrow}>IN-APP BALANCE</Text>
                  <Text style={styles.coinInfoTitle}>RBX Coin</Text>
                </View>
                <View style={styles.coinInfoBalance}>
                  <View style={styles.coinIcon}><Text style={styles.coinIconText}>⬢</Text></View>
                  <Text style={styles.coinInfoAmount}>0</Text>
                </View>
              </View>
              <Text style={styles.coinInfoBody}>
                RBX Coin is a demo-only counter, not Robux. This app does not connect to Roblox or offer real currency. There are no coin earning or spending actions, so the balance stays at 0.
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => setCoinInfoVisible(false)}
                style={styles.coinInfoAction}
              >
                <Text style={styles.coinInfoActionText}>Got it</Text>
              </Pressable>
            </View>
          </SafeAreaView>
        </Modal>
    </AppFrame>
  );
}

export function OutfitsScreen() {
  const screenOrder = ['Shirts', 'Gear', 'Pants', 'Hair', 'Emotes', 'Shoes', 'Accessories'] as const;

  return (
    <Screen
      title="Outfits"
      onBack={() => router.back()}
    >
      <AppScroll>
        {screenOrder.map((name) => {
          if (name === 'Emotes') {
            return (
              <Pressable
                key="Emotes"
                accessibilityRole="button"
                onPress={() => router.push('/emotes')}
                style={[styles.categoryCard, styles.emoteCategoryCard]}
              >
                <View pointerEvents="none" style={[styles.categoryCorner, { backgroundColor: '#1D9B88' }]} />
                <View style={[styles.categoryIcon, styles.emoteCategoryIcon]}>
                  <EmoteSilhouette pose="dance" size={55} />
                </View>
                <View style={styles.categoryCopy}>
                  <Text style={styles.categoryName}>Emotes</Text>
                  <Text style={styles.categorySubtitle}>Express yourself in style.</Text>
                </View>
                <Text style={styles.categoryChevron}>›</Text>
              </Pressable>
            );
          }

          const category = categories.find((entry) => entry.name === name);
          const item = catalogItems.find((catalogItem) => catalogItem.category === name);
          if (!category || !item) return null;
          const categoryPreviewItem = category.name === 'Pants'
            ? { ...item, colors: ['#D7E0E9', '#78879A'] as [string, string] }
            : category.name === 'Hair'
              ? { ...item, colors: ['#D6A75F', '#694529'] as [string, string] }
              : item;
          return (
            <Pressable
              key={category.name}
              accessibilityRole="button"
              onPress={() => router.push(`/catalog?category=${category.name}`)}
              style={[styles.categoryCard, { backgroundColor: `${category.color}33` }]}
            >
              <View pointerEvents="none" style={[styles.categoryCorner, { backgroundColor: category.color }]} />
              <View style={[styles.categoryIcon, { backgroundColor: `${category.color}42` }]}>
                {category.name === 'Shirts' ? (
                  <AvatarFigure
                    tone="#E6B28A"
                    shirtColor="#E8E2D6"
                    pantsColor="#354057"
                    hairColor="#3B2E32"
                    hairStyle="swept"
                    topStyle="jacket"
                    width={38}
                    height={54}
                  />
                ) : category.name === 'Gear' ? (
                  <GearChainIllustration size={58} />
                ) : (
                  <ProductIllustration item={categoryPreviewItem} width={60} height={60} />
                )}
              </View>
              <View style={styles.categoryCopy}>
                <Text style={styles.categoryName}>
                  {category.name === 'Hair' ? 'Hairstyles' : category.name}
                </Text>
                <Text style={styles.categorySubtitle}>{category.subtitle}</Text>
              </View>
              <Text style={styles.categoryChevron}>›</Text>
            </Pressable>
          );
        })}
      </AppScroll>
    </Screen>
  );
}

export function CatalogScreen() {
  const params = useLocalSearchParams<{ category?: string }>();
  const initialCategory = params.category === 'Hair'
    ? 'Hairstyles'
    : categories.some((category) => category.name === params.category)
      ? params.category as CatalogCategory
      : 'All';
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [query, setQuery] = useState('');
  const [searchVisible, setSearchVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);
  const { favoriteIds, toggleFavorite } = useAppState();

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filterCategory = selectedCategory === 'Hairstyles' ? 'Hair' : selectedCategory;
    return catalogItems.filter((item) => {
      const categoryMatches = filterCategory === 'All' || item.category === filterCategory;
      const categoryLabel = item.category === 'Hair' ? 'Hairstyles' : item.category;
      const queryMatches =
        !normalizedQuery ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        categoryLabel.toLowerCase().includes(normalizedQuery);
      return categoryMatches && queryMatches;
    });
  }, [query, selectedCategory]);

  const title = selectedCategory === 'All'
    ? 'Style catalog'
    : selectedCategory === 'Hair' ? 'Hairstyles' : selectedCategory;

  return (
    <AppFrame>
      <ScreenHeader
        title={title}
        onBack={() => router.back()}
        trailing={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={searchVisible ? 'Hide catalog search' : 'Search catalog'}
            onPress={() => {
              if (searchVisible) setQuery('');
              setSearchVisible((visible) => !visible);
            }}
            style={styles.catalogHeaderAction}
          >
            <Text style={styles.catalogHeaderActionText}>⌕</Text>
          </Pressable>
        }
      />
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.catalogRow}
        contentContainerStyle={styles.catalogListContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        extraData={favoriteIds}
        ListHeaderComponent={
          <View style={styles.catalogListHeader}>
            {searchVisible ? (
              <TextInput
                accessibilityLabel="Search catalog"
                value={query}
                onChangeText={setQuery}
                placeholder="Search outfits and accessories"
                placeholderTextColor={colors.muted}
                returnKeyType="search"
                style={styles.searchInput}
              />
            ) : null}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
              {CATEGORY_NAMES.map((name) => {
                const active = name === selectedCategory;
                return (
                  <Pressable
                    key={name}
                    onPress={() => setSelectedCategory(name)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    style={[styles.filterChip, active && styles.filterChipActive]}
                  >
                    <Text style={[styles.filterText, active && styles.filterTextActive]}>{name}</Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🔎</Text>
            <Text style={styles.emptyTitle}>No pieces found</Text>
            <Text style={uiStyles.muted}>Try another search or choose a different collection.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <CatalogCard
            item={item}
            isFavorite={favoriteIds.includes(item.id)}
            onPress={() => setSelectedItem(item)}
            onToggleFavorite={() => toggleFavorite(item.id)}
          />
        )}
      />
      <ProductDetails
        item={selectedItem}
        visible={selectedItem !== null}
        onClose={() => setSelectedItem(null)}
      />
    </AppFrame>
  );
}

export function AvatarsScreen() {
  const { activeAvatar, activeAvatarId, avatars, selectAvatar, removeAvatar, isHydrated } = useAppState();
  const [avatarToRemove, setAvatarToRemove] = useState<AvatarLook | null>(null);
  const equippedItems = getEquippedCatalogItems(activeAvatar);

  return (
    <Screen
      title="Avatar collection"
      subtitle="Your characters, your own style"
      onBack={() => router.back()}
    >
      <AppScroll>
        {isHydrated ? (
          <>
            <View style={styles.avatarHero}>
              <View style={styles.avatarHeroOrb} />
              <AvatarOutfitPreview avatar={activeAvatar} width={110} height={140} />
              <Text style={styles.avatarHeroEyebrow}>CURRENTLY SELECTED</Text>
              <Text style={styles.avatarHeroTitle}>{activeAvatar.name}</Text>
              <Text style={styles.avatarHeroSubtitle}>
                {equippedItems.length
                  ? `Styled with ${equippedItems.length} ${equippedItems.length === 1 ? 'piece' : 'pieces'}`
                  : 'Ready for a new style'}
              </Text>
              <View style={styles.avatarHeroActions}>
                <PrimaryButton
                  label="Edit selected"
                  secondary
                  onPress={() =>
                    router.push({ pathname: '/editor', params: { avatarId: activeAvatar.id } })
                  }
                  style={styles.avatarHeroAction}
                />
                <PrimaryButton
                  label="Create new"
                  onPress={() => router.push('/editor')}
                  style={styles.avatarHeroAction}
                />
              </View>
            </View>

            <SectionTitle title={`Your looks · ${avatars.length}`} />
            <View style={styles.avatarList}>
              {avatars.map((avatar) => {
                const selected = avatar.id === activeAvatarId;
                const wornItems = getEquippedCatalogItems(avatar);
                const canRemove = avatars.length > 1;
                return (
                  <View
                    key={avatar.id}
                    style={[styles.avatarRow, selected && styles.avatarRowSelected]}
                  >
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`${avatar.name}${selected ? ', selected' : ', select look'}`}
                      accessibilityState={{ selected }}
                      onPress={() => selectAvatar(avatar.id)}
                      style={styles.avatarRowMain}
                    >
                      <AvatarBadge emoji={avatar.emoji} size={52} />
                      <View style={styles.avatarRowCopy}>
                        <Text numberOfLines={1} style={styles.avatarRowName}>{avatar.name}</Text>
                        <Text numberOfLines={1} style={styles.avatarRowSubtitle}>
                          {wornItems.length ? wornItems.map((item) => item.name).join(' · ') : 'A fresh canvas'}
                        </Text>
                      </View>
                      <Text style={[styles.avatarCheck, selected && styles.avatarCheckActive]}>
                        {selected ? '✓' : '›'}
                      </Text>
                    </Pressable>
                    <View style={styles.avatarRowActions}>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Edit ${avatar.name}`}
                        onPress={() =>
                          router.push({ pathname: '/editor', params: { avatarId: avatar.id } })
                        }
                        style={styles.avatarActionButton}
                      >
                        <Text style={styles.avatarEditIcon}>✎</Text>
                      </Pressable>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={
                          canRemove
                            ? `Remove ${avatar.name}`
                            : 'Cannot remove the last look in your collection'
                        }
                        accessibilityState={{ disabled: !canRemove }}
                        disabled={!canRemove}
                        onPress={() => setAvatarToRemove(avatar)}
                        style={[
                          styles.avatarActionButton,
                          styles.avatarDeleteButton,
                          !canRemove && styles.avatarActionDisabled,
                        ]}
                      >
                        <Text style={styles.avatarDeleteIcon}>×</Text>
                      </Pressable>
                    </View>
                  </View>
                );
              })}
            </View>
            {avatars.length === 1 ? (
              <Text style={styles.avatarLastLookHint}>
                Keep at least one look in your collection.
              </Text>
            ) : null}
            <Surface style={styles.noteCard}>
              <Text style={styles.noteEmoji}>ℹ️</Text>
              <Text style={[uiStyles.muted, styles.noteText]}>
                Your looks and favorites are saved on this device. Sign-in and in-game publishing are not part of this demo.
              </Text>
            </Surface>
          </>
        ) : (
          <Surface style={styles.avatarLoading}>
            <Text style={uiStyles.muted}>Loading your saved looks...</Text>
          </Surface>
        )}
      </AppScroll>
      <Modal
        transparent
        animationType="fade"
        visible={avatarToRemove !== null}
        onRequestClose={() => setAvatarToRemove(null)}
      >
        <View style={styles.avatarModalBackdrop}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Cancel remove look"
            onPress={() => setAvatarToRemove(null)}
            style={StyleSheet.absoluteFill}
          />
          {avatarToRemove ? (
            <View style={styles.avatarConfirmCard}>
              <Text style={styles.avatarConfirmEyebrow}>REMOVE LOOK</Text>
              <View style={styles.avatarConfirmIdentity}>
                <AvatarBadge emoji={avatarToRemove.emoji} size={54} />
                <Text style={styles.avatarConfirmName}>{avatarToRemove.name}</Text>
              </View>
              <Text style={styles.avatarConfirmMessage}>
                {avatarToRemove.id === activeAvatarId
                  ? 'This is your selected look. Another saved look will become active after removal.'
                  : 'This look will be removed from your collection. This action can’t be undone.'}
              </Text>
              <View style={styles.avatarConfirmActions}>
                <PrimaryButton
                  label="Cancel"
                  secondary
                  onPress={() => setAvatarToRemove(null)}
                  style={styles.avatarConfirmAction}
                />
                <PrimaryButton
                  label="Remove"
                  onPress={() => {
                    removeAvatar(avatarToRemove.id);
                    setAvatarToRemove(null);
                  }}
                  style={{ ...styles.avatarConfirmAction, ...styles.avatarRemoveConfirm }}
                />
              </View>
            </View>
          ) : null}
        </View>
      </Modal>
    </Screen>
  );
}

export function EditorScreen() {
  const params = useLocalSearchParams<{ avatarId?: string }>();
  const avatarId = typeof params.avatarId === 'string' ? params.avatarId : undefined;
  const { addAvatar, updateAvatar, avatars, isHydrated } = useAppState();
  const avatarToEdit = avatarId ? avatars.find((avatar) => avatar.id === avatarId) : undefined;

  if (avatarId && !isHydrated) {
    return (
      <Screen title="Edit your look" onBack={() => router.back()}>
        <AppScroll>
          <Surface style={styles.avatarLoading}>
            <Text style={uiStyles.muted}>Loading your saved look...</Text>
          </Surface>
        </AppScroll>
      </Screen>
    );
  }

  if (avatarId && !avatarToEdit) {
    return (
      <Screen title="Look not found" onBack={() => router.back()}>
        <AppScroll>
          <View style={styles.avatarEmptyState}>
            <Text style={styles.avatarEmptyTitle}>This look is no longer available.</Text>
            <PrimaryButton label="Back to collection" onPress={() => router.replace('/avatars')} />
          </View>
        </AppScroll>
      </Screen>
    );
  }

  return (
    <AvatarEditorForm
      key={avatarToEdit?.id ?? 'create'}
      avatar={avatarToEdit ?? null}
      avatars={avatars}
      onSave={(details) => {
        if (avatarToEdit) updateAvatar(avatarToEdit.id, details);
        else addAvatar(details);
        router.replace('/avatars');
      }}
    />
  );
}

function AvatarEditorForm({
  avatar,
  avatars,
  onSave,
}: {
  avatar: AvatarLook | null;
  avatars: AvatarLook[];
  onSave: (details: Pick<AvatarLook, 'name' | 'emoji' | 'tone'>) => void;
}) {
  const [name, setName] = useState(avatar?.name ?? `New look ${avatars.length + 1}`);
  const [emoji, setEmoji] = useState(avatar?.emoji ?? avatarEmojis[0]);
  const [tone, setTone] = useState(avatar?.tone ?? skinTones[1]);
  const [nameError, setNameError] = useState<string | null>(null);

  return (
    <Screen
      title={avatar ? 'Edit your look' : 'Create a look'}
      subtitle={avatar ? 'Update your character details' : 'Make your next character feel like you'}
      onBack={() => router.back()}
    >
      <AppScroll>
        <View style={styles.editorPreview}>
          <View style={[styles.previewAura, { backgroundColor: `${tone}22` }]} />
          <AvatarBadge emoji={emoji} size={114} />
          <Text style={styles.previewLabel}>{avatar ? 'EDITING YOUR LOOK' : 'YOUR NEW CHARACTER'}</Text>
          <Text style={styles.previewName}>{name.trim() || 'Untitled look'}</Text>
          <Text style={styles.previewHint}>Your choices update the preview as you go.</Text>
        </View>

        <Surface style={styles.editorPanel}>
          <Text style={styles.fieldLabel}>Give your look a name</Text>
          <TextInput
            accessibilityLabel="Avatar look name"
            value={name}
            onChangeText={(value) => {
              setName(value);
              setNameError(null);
            }}
            maxLength={24}
            placeholder="Name your look"
            placeholderTextColor={colors.muted}
            style={styles.nameInput}
            returnKeyType="done"
            onSubmitEditing={Keyboard.dismiss}
          />
          {nameError ? <Text style={styles.validationError}>{nameError}</Text> : null}

          <Text style={styles.fieldLabel}>Choose a character</Text>
          <View style={styles.emojiChoices}>
            {avatarEmojis.map((choice) => (
              <Pressable
                key={choice}
                accessibilityRole="button"
                accessibilityState={{ selected: choice === emoji }}
                onPress={() => setEmoji(choice)}
                style={[styles.emojiChoice, choice === emoji && styles.emojiChoiceActive]}
              >
                <Text style={styles.emojiChoiceText}>{choice}</Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.fieldLabel}>Pick a skin tone</Text>
          <View style={styles.toneChoices}>
            {skinTones.map((choice) => (
              <Pressable
                key={choice}
                accessibilityRole="button"
                accessibilityLabel={`Select skin tone ${choice}`}
                accessibilityState={{ selected: choice === tone }}
                onPress={() => setTone(choice)}
                style={[
                  styles.toneChoice,
                  { backgroundColor: choice },
                  choice === tone && styles.toneChoiceActive,
                ]}
              />
            ))}
          </View>
        </Surface>

        <PrimaryButton
          label={avatar ? 'Save changes' : 'Save this look'}
          onPress={() => {
            const trimmedName = name.trim();
            if (!trimmedName) {
              setNameError('Add a name before saving this look.');
              return;
            }
            const duplicateName = avatars.some(
              (existing) =>
                existing.id !== avatar?.id &&
                existing.name.trim().toLowerCase() === trimmedName.toLowerCase(),
            );
            if (duplicateName) {
              setNameError('A look with this name already exists.');
              return;
            }
            onSave({ name: trimmedName, emoji, tone });
          }}
        />
        <Text style={styles.disclaimer}>
          This is a local visual preview only. It does not create or publish a game account avatar.
        </Text>
      </AppScroll>
    </Screen>
  );
}

export function EmotesScreen() {
  const [selectedEmote, setSelectedEmote] = useState(emotes[0]);
  const [replayKey, setReplayKey] = useState(0);
  const [motion] = useState(() => new Animated.Value(0));

  useEffect(() => {
    motion.stopAnimation();
    motion.setValue(0);

    const duration = selectedEmote.id === 'dance' ? 280 : 420;
    const preview = Animated.loop(
      Animated.sequence([
        Animated.timing(motion, { toValue: 1, duration, useNativeDriver: true }),
        Animated.timing(motion, { toValue: 0, duration, useNativeDriver: true }),
      ]),
      { iterations: selectedEmote.id === 'dance' ? 4 : 2 },
    );

    preview.start();

    return () => {
      preview.stop();
    };
  }, [motion, replayKey, selectedEmote]);

  const rotationRange =
    selectedEmote.id === 'wave'
      ? ['-12deg', '12deg', '-12deg']
      : selectedEmote.id === 'dance'
        ? ['-10deg', '12deg', '-10deg']
        : selectedEmote.id === 'shrug' || selectedEmote.id === 'laugh'
          ? ['-4deg', '4deg', '-4deg']
          : ['0deg', '0deg', '0deg'];
  const lift = selectedEmote.id === 'dance' || selectedEmote.id === 'celebrate' ? -16 : -5;
  const scalePeak = selectedEmote.id === 'pose' || selectedEmote.id === 'celebrate' ? 1.12 : 1.06;
  const translateX = selectedEmote.id === 'point' ? 10 : 0;
  const animatedRotation = motion.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: rotationRange,
  });
  const animatedLift = motion.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, lift, 0],
  });
  const animatedScale = motion.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, scalePeak, 1],
  });
  const animatedX = motion.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, translateX, 0],
  });

  return (
    <Screen
      title="Emotes"
      onBack={() => router.back()}
    >
      <View style={styles.emoteContent}>
        <View
          style={[
            styles.emoteStage,
            {
              backgroundColor: `${selectedEmote.color}24`,
              borderColor: `${selectedEmote.color}99`,
            },
          ]}
        >
          <View style={[styles.emoteStageGlow, { backgroundColor: selectedEmote.color }]} />
          <Text style={styles.emoteStageLabel}>LIVE EMOTE PREVIEW</Text>
          <Animated.View
            style={[
              styles.emoteStageFigure,
              {
                transform: [
                  { translateX: animatedX },
                  { translateY: animatedLift },
                  { rotate: animatedRotation },
                  { scale: animatedScale },
                ],
              },
            ]}
          >
            <EmoteSilhouette pose={selectedEmote.id} size={142} />
          </Animated.View>
          <View style={styles.emoteStageCopy}>
            <Text style={styles.emoteStageName}>
              {selectedEmote.emoji} {selectedEmote.name}
            </Text>
            <Text style={styles.emoteStageSubtitle}>{selectedEmote.subtitle}</Text>
          </View>
          <PrimaryButton
            label="Play emote again"
            onPress={() => setReplayKey((key) => key + 1)}
            style={{ ...styles.emotePlayButton, backgroundColor: selectedEmote.color }}
          />
        </View>
        <ScrollView
          style={styles.emoteListScroll}
          contentContainerStyle={styles.emoteListContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.emoteGrid}>
            {emotes.map((emote) => {
              const active = emote.id === selectedEmote.id;
              return (
                <Pressable
                  key={emote.id}
                  accessibilityRole="button"
                  accessibilityLabel={`Preview ${emote.name} emote`}
                  accessibilityState={{ selected: active }}
                  onPress={() => {
                    setSelectedEmote(emote);
                    setReplayKey((key) => key + 1);
                  }}
                  style={[
                    styles.emoteCard,
                    { backgroundColor: `${emote.color}30` },
                    active && { borderColor: emote.color, borderWidth: 2 },
                  ]}
                >
                  <Text style={styles.emoteName}>{emote.name}</Text>
                  <View style={[styles.emoteFigureGlow, { backgroundColor: emote.color }]} />
                  <EmoteSilhouette pose={emote.id} size={86} />
                  <View style={[styles.emoteColorBar, { backgroundColor: emote.color }]} />
                  <Text style={styles.emotePreviewAction}>
                    {active ? 'Tap to replay' : 'Tap to preview'}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          <Text style={styles.disclaimer}>
            Emotes are visual previews in this demo and do not control an in-game character.
          </Text>
        </ScrollView>
      </View>
    </Screen>
  );
}

export function ConverterScreen() {
  const [amount, setAmount] = useState('1000');
  const trimmedAmount = amount.trim();
  const validNumberFormat =
    /^\d+$/.test(trimmedAmount) || /^\d{1,3}(,\d{3})+$/.test(trimmedAmount);
  const numericAmount = validNumberFormat ? Number(trimmedAmount.replace(/,/g, '')) : null;
  const validAmount =
    numericAmount !== null &&
    Number.isSafeInteger(numericAmount) &&
    numericAmount >= MIN_CALCULATOR_ROBUX &&
    numericAmount <= MAX_CALCULATOR_ROBUX;
  const estimate = validAmount ? numericAmount * STANDARD_DEVEX_RATE_USD : null;
  const formattedUSD =
    estimate === null
      ? '—'
      : new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(estimate);
  const amountFeedback =
    trimmedAmount.length === 0
      ? `Enter a whole number from ${MIN_CALCULATOR_ROBUX.toLocaleString('en-US')} to ${MAX_CALCULATOR_ROBUX.toLocaleString('en-US')}.`
      : !validNumberFormat
        ? 'Use whole numbers only; commas must separate groups of three digits.'
        : numericAmount !== null && numericAmount < MIN_CALCULATOR_ROBUX
          ? `Minimum amount is ${MIN_CALCULATOR_ROBUX.toLocaleString('en-US')} Robux.`
          : numericAmount !== null && numericAmount > MAX_CALCULATOR_ROBUX
            ? `Maximum amount is ${MAX_CALCULATOR_ROBUX.toLocaleString('en-US')} Robux.`
            : numericAmount !== null && !Number.isSafeInteger(numericAmount)
              ? 'Enter a smaller whole number.'
              : '';

  return (
    <Screen
      title="Value calculator"
      subtitle="A quick, educational estimate"
      onBack={() => router.back()}
    >
      <AppScroll>
        <View style={styles.converterHero}>
          <Text style={styles.converterHeroIcon}>↗</Text>
          <Text style={styles.converterHeroTitle}>Estimate a value</Text>
          <Text style={styles.converterHeroText}>
            Enter 100 to 10,000 Robux for an illustrative estimate at the standard DevEx rate.
          </Text>
        </View>
        <Surface style={styles.converterPanel}>
          <Text style={styles.fieldLabel}>Robux amount</Text>
          <View style={styles.amountInputWrap}>
            <Text style={styles.currencyMark}>R$</Text>
            <TextInput
              accessibilityLabel="Amount in Robux"
              accessibilityHint="Enter a whole number from 100 to 10,000. Commas may be used as thousands separators."
              keyboardType="number-pad"
              value={amount}
              onChangeText={setAmount}
              maxLength={14}
              placeholder="100-10,000"
              placeholderTextColor={colors.muted}
              style={styles.amountInput}
              returnKeyType="done"
              onSubmitEditing={Keyboard.dismiss}
            />
          </View>
          <Text style={validAmount ? styles.converterInputHint : styles.validationError}>
            {validAmount ? 'Supported range: 100-10,000 whole Robux.' : amountFeedback}
          </Text>
          <View style={styles.amountPresets}>
            {CALCULATOR_PRESETS.map((value) => {
              const selected = validAmount && numericAmount === value;
              return (
                <Pressable
                  key={value}
                  onPress={() => {
                    Keyboard.dismiss();
                    setAmount(String(value));
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  style={[styles.presetButton, selected && styles.presetButtonActive]}
                >
                  <Text style={[styles.presetText, selected && styles.presetTextActive]}>
                    {value.toLocaleString('en-US')}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          <View style={styles.estimateResult}>
            <Text style={styles.estimateLabel}>ILLUSTRATIVE STANDARD DEVEX ESTIMATE</Text>
            <Text style={styles.estimateValue}>{formattedUSD}</Text>
            <Text style={styles.estimateRate}>
              {validAmount && numericAmount !== null
                ? `${numericAmount.toLocaleString('en-US')} x $${STANDARD_DEVEX_RATE_USD.toFixed(4)} per eligible Earned Robux`
                : 'Enter a valid amount to calculate.'}
            </Text>
          </View>
        </Surface>
        <Surface style={styles.noteCard}>
          <Text style={styles.noteEmoji}>ℹ️</Text>
          <Text style={[uiStyles.muted, styles.noteText]}>
            Standard rate used: $0.0038 per eligible Earned Robux. DevEx requires at least {DEVEX_MINIMUM_EARNED_ROBUX.toLocaleString('en-US')} eligible Earned Robux, so this calculator&apos;s 100-10,000 range is an educational estimate, not a cash-out quote. Eligibility and rates can vary; check Roblox Creator Hub for current terms.
          </Text>
        </Surface>
      </AppScroll>
    </Screen>
  );
}

export function SavedScreen() {
  const { favoriteIds, toggleFavorite } = useAppState();
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);
  const savedItems = catalogItems.filter((item) => favoriteIds.includes(item.id));

  return (
    <AppFrame>
      <ScreenHeader
        title="Saved pieces"
        subtitle="Your personal style shortlist"
        onBack={() => router.back()}
      />
      <AppScroll>
        {savedItems.length ? (
          <>
            <Text style={uiStyles.muted}>
              {savedItems.length} {savedItems.length === 1 ? 'piece' : 'pieces'} saved for later.
            </Text>
            <View style={styles.catalogGrid}>
              {savedItems.map((item) => (
                <CatalogCard
                  key={item.id}
                  item={item}
                  isFavorite
                  onPress={() => setSelectedItem(item)}
                  onToggleFavorite={() => toggleFavorite(item.id)}
                />
              ))}
            </View>
          </>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>♡</Text>
            <Text style={styles.emptyTitle}>Your shortlist starts here</Text>
            <Text style={uiStyles.muted}>Tap a heart on anything you love and it will show up here.</Text>
            <PrimaryButton label="Explore the catalog" onPress={() => router.push('/catalog')} />
          </View>
        )}
      </AppScroll>
      <ProductDetails
        item={selectedItem}
        visible={selectedItem !== null}
        onClose={() => setSelectedItem(null)}
      />
    </AppFrame>
  );
}

const styles = StyleSheet.create({
  avatarBadge: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#292543',
    borderWidth: 1,
    borderColor: '#514479',
    overflow: 'hidden',
  },
  homeScroll: { gap: 13, paddingTop: 10, paddingBottom: 24 },
  homeTop: { minHeight: 38, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  homeBrand: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 11 },
  homeActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  brandTitle: { color: colors.text, fontSize: 16, fontWeight: '900', letterSpacing: 0.1 },
  brandSubtitle: { color: '#A8A5C9', fontSize: 7, letterSpacing: 0.85, marginTop: 3 },
  savedButton: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: colors.surfaceRaised,
    borderColor: '#61548C',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  savedButtonText: { color: '#F6D6FF', fontSize: 20, fontWeight: '900', lineHeight: 23 },
  coinBar: {
    height: 43,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 18,
    borderRadius: 25,
    backgroundColor: '#51456A',
    borderWidth: 1,
    borderColor: '#8A7AA6',
  },
  coinBarPressed: { opacity: 0.82 },
  coinLabel: { color: '#F1EAFB', fontSize: 13, fontWeight: '800' },
  coinDivider: { height: 22, width: 1, backgroundColor: '#C4B6D7' },
  coinIcon: { width: 22, height: 22, borderRadius: 8, backgroundColor: colors.purple, alignItems: 'center', justifyContent: 'center' },
  coinIconText: { color: '#FFF', fontSize: 13, fontWeight: '900' },
  coinAmount: { color: '#FFF', fontSize: 14, fontWeight: '900', minWidth: 12 },
  coinChevron: { color: '#D8CDEA', fontSize: 20, fontWeight: '900', lineHeight: 22 },
  coinInfoScrim: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000000B8', padding: 20 },
  coinInfoCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: colors.background,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    gap: 16,
  },
  coinInfoHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  coinInfoEyebrow: { color: colors.purpleLight, fontSize: 9, fontWeight: '900', letterSpacing: 1.1 },
  coinInfoTitle: { color: colors.text, fontSize: 22, fontWeight: '900', marginTop: 4 },
  coinInfoBalance: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  coinInfoAmount: { color: colors.text, fontSize: 24, fontWeight: '900' },
  coinInfoBody: { color: '#D7D9E5', fontSize: 13, lineHeight: 20 },
  coinInfoAction: {
    minHeight: 46,
    borderRadius: 15,
    backgroundColor: colors.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinInfoActionText: { color: '#FFF', fontSize: 14, fontWeight: '900' },
  featureGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  featureCard: {
    width: '48.3%',
    minHeight: 190,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#FFFFFF42',
    padding: 10,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  featureCardWide: { width: '100%', minHeight: 120, flexDirection: 'row', alignItems: 'center' },
  featureCopy: { flex: 1, alignItems: 'flex-start', gap: 4, zIndex: 1 },
  featureTitle: { color: '#FFF', fontSize: 15, lineHeight: 18, fontWeight: '900' },
  featureSubtitle: { color: '#F3EFFF', fontSize: 9, lineHeight: 12 },
  featureAction: {
    borderWidth: 1,
    borderColor: '#FFFFFFC8',
    borderRadius: 18,
    paddingHorizontal: 9,
    paddingVertical: 5,
    marginTop: 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    overflow: 'hidden',
    shadowColor: '#120822',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  featureActionSheen: {
    position: 'absolute',
    top: 1,
    left: 5,
    right: 5,
    height: '48%',
    borderRadius: 18,
    backgroundColor: '#FFFFFF55',
  },
  featureActionText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 10,
    letterSpacing: 0.1,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  featureArrow: {
    color: '#FFFFFF',
    fontSize: 15,
    lineHeight: 15,
    fontWeight: '900',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  featureArt: {
    height: 116,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  featureArtWide: { width: 168, height: 118, marginTop: 0 },
  bannerFigures: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', width: '100%', gap: 0 },
  bannerEmote: { width: 75, height: 90, alignItems: 'center', justifyContent: 'center' },
  bannerEmoteGlow: { position: 'absolute', width: 64, height: 64, borderRadius: 32, opacity: 0.28 },
  converterFigure: { width: 74, height: 110, alignItems: 'center', justifyContent: 'center' },
  characterPair: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center' },
  homeItems: { flexDirection: 'row', gap: 10 },
  homeItem: {
    flex: 1,
    minHeight: 125,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 9,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
  },
  homeItemArt: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  homeItemName: { width: '100%', textAlign: 'center', color: colors.text, fontWeight: '800', fontSize: 10 },
  disclaimer: { color: '#7E849C', fontSize: 10, lineHeight: 15, textAlign: 'center', paddingHorizontal: 8 },
  categoryCard: {
    minHeight: 77,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#FFFFFF22',
    paddingHorizontal: 10,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  categoryCorner: {
    position: 'absolute',
    top: -24,
    right: -19,
    width: 48,
    height: 48,
    opacity: 0.58,
    transform: [{ rotate: '45deg' }],
  },
  categoryIcon: {
    width: 58,
    height: 58,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#FFFFFF22',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  emoteCategoryIcon: { backgroundColor: '#173A47' },
  emoteCategoryCard: { backgroundColor: '#123A37' },
  categoryCopy: { flex: 1, gap: 4 },
  categoryName: { color: '#FFF', fontWeight: '900', fontSize: 15 },
  categorySubtitle: { color: '#C6D0D9', fontSize: 9 },
  categoryChevron: { color: '#FFF', fontSize: 24, paddingHorizontal: 3 },
  catalogListContent: { paddingHorizontal: pageHorizontalPadding, paddingTop: 4, paddingBottom: 28 },
  catalogListHeader: { gap: 13, paddingBottom: 13 },
  catalogRow: { justifyContent: 'space-between', marginBottom: 13 },
  catalogHeaderAction: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  catalogHeaderActionText: { color: '#FFF', fontSize: 26, lineHeight: 29, marginTop: -4 },
  searchInput: {
    height: 48,
    backgroundColor: colors.surface,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 15,
    color: colors.text,
    fontSize: 13,
  },
  filterRow: { gap: 8, paddingRight: 20 },
  filterChip: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: colors.surface,
  },
  filterChipActive: { backgroundColor: colors.purple, borderColor: colors.purple },
  filterText: { color: colors.muted, fontSize: 11, fontWeight: '700' },
  filterTextActive: { color: '#FFF' },
  catalogGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 13 },
  catalogCard: {
    width: '48.3%',
    borderRadius: 13,
    backgroundColor: '#192C38',
    borderWidth: 1,
    borderColor: '#314554',
    overflow: 'hidden',
  },
  catalogArt: {
    height: 128,
    margin: 5,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: '#172A37',
  },
  catalogArtGlow: {
    position: 'absolute',
    height: 96,
    width: 96,
    borderRadius: 50,
    opacity: 0.34,
  },
  catalogInfo: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 7, paddingBottom: 8, gap: 3 },
  catalogText: { flex: 1, alignItems: 'center', gap: 4 },
  catalogDivider: { height: 1, width: '92%', backgroundColor: '#73818A', opacity: 0.7 },
  catalogName: { color: colors.text, fontWeight: '800', fontSize: 10, textAlign: 'center', minHeight: 27 },
  heartButton: { width: 27, height: 27, borderRadius: 9, backgroundColor: colors.surfaceRaised, alignItems: 'center', justifyContent: 'center' },
  heartText: { color: colors.muted, fontSize: 18, lineHeight: 21 },
  heartTextActive: { color: colors.pink },
  emptyState: { alignItems: 'center', paddingHorizontal: 20, paddingTop: 55, gap: 11 },
  emptyEmoji: { fontSize: 45, color: colors.purpleLight },
  emptyTitle: { color: colors.text, fontSize: 18, fontWeight: '900', textAlign: 'center' },
  modalScrim: { flex: 1, justifyContent: 'flex-end', backgroundColor: '#000000A8' },
  modalCard: {
    backgroundColor: colors.background,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    maxHeight: '90%',
    paddingHorizontal: pageHorizontalPadding,
    paddingTop: 11,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderColor: colors.border,
    gap: 12,
  },
  modalHandle: { width: 42, height: 4, borderRadius: 5, backgroundColor: '#555B75', alignSelf: 'center', marginBottom: 2 },
  modalBody: { flexGrow: 1, flexShrink: 1 },
  modalBodyContent: { gap: 15, paddingBottom: 2 },
  modalArt: { height: 165, borderRadius: 18, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  modalEmoji: { fontSize: 92, textShadowColor: '#0A0B13', textShadowRadius: 14 },
  modalTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  modalTitle: { color: colors.text, fontSize: 20, fontWeight: '900' },
  modalCategory: { color: colors.muted, fontSize: 12, marginTop: 4 },
  modalDescription: { color: '#D7D9E5', fontSize: 13, lineHeight: 20 },
  modalFootnote: { color: '#81879C', fontSize: 10, lineHeight: 15 },
  modalActions: { flexDirection: 'row', gap: 10, flexShrink: 0 },
  modalAddedAction: { backgroundColor: '#16836D', borderColor: '#49D7B3', borderWidth: 1 },
  avatarHero: {
    alignItems: 'center',
    backgroundColor: '#23194A',
    borderWidth: 1,
    borderColor: '#4C388C',
    borderRadius: 22,
    padding: 20,
    gap: 8,
    overflow: 'hidden',
  },
  avatarHeroOrb: { position: 'absolute', top: -50, width: 200, height: 200, borderRadius: 120, backgroundColor: '#8055D1', opacity: 0.2 },
  avatarHeroEyebrow: { color: colors.purpleLight, fontSize: 9, fontWeight: '900', letterSpacing: 1.2 },
  avatarHeroTitle: { color: colors.text, fontSize: 21, fontWeight: '900' },
  avatarHeroSubtitle: { color: '#D0C6E9', fontSize: 11, marginBottom: 5 },
  avatarHeroActions: { flexDirection: 'row', width: '100%', gap: 9, marginTop: 3 },
  avatarHeroAction: { flex: 1, paddingHorizontal: 8 },
  avatarList: { gap: 10 },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    padding: 11,
    borderRadius: 18,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatarRowSelected: { borderColor: colors.purple, backgroundColor: '#17142A' },
  avatarRowMain: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: 9 },
  avatarRowCopy: { flex: 1, gap: 4 },
  avatarRowName: { color: colors.text, fontSize: 13, fontWeight: '800' },
  avatarRowSubtitle: { color: colors.muted, fontSize: 10 },
  avatarCheck: { color: colors.muted, fontSize: 20, paddingHorizontal: 5 },
  avatarCheckActive: { color: colors.green, fontWeight: '900' },
  avatarRowActions: { flexDirection: 'row', gap: 6 },
  avatarActionButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#514479',
    backgroundColor: '#241E3D',
  },
  avatarEditIcon: { color: colors.purpleLight, fontSize: 19, fontWeight: '800' },
  avatarDeleteButton: { backgroundColor: '#3A202B', borderColor: '#784253' },
  avatarDeleteIcon: { color: '#FF9DAB', fontSize: 24, lineHeight: 26, fontWeight: '700' },
  avatarActionDisabled: { opacity: 0.38 },
  avatarLastLookHint: { color: colors.muted, fontSize: 11, textAlign: 'center', paddingVertical: 2 },
  avatarLoading: { minHeight: 150, alignItems: 'center', justifyContent: 'center', padding: 20 },
  avatarEmptyState: { alignItems: 'center', gap: 14, paddingVertical: 40 },
  avatarEmptyTitle: { color: colors.text, fontSize: 16, fontWeight: '800', textAlign: 'center' },
  avatarModalBackdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.68)',
    padding: 24,
  },
  avatarConfirmCard: {
    width: '100%',
    maxWidth: 420,
    padding: 20,
    gap: 13,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  avatarConfirmEyebrow: { color: '#FF9DAB', fontSize: 9, fontWeight: '900', letterSpacing: 1.3 },
  avatarConfirmIdentity: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatarConfirmName: { flex: 1, color: colors.text, fontSize: 18, fontWeight: '900' },
  avatarConfirmMessage: { color: '#D6D1E6', fontSize: 12, lineHeight: 19 },
  avatarConfirmActions: { flexDirection: 'row', gap: 10, marginTop: 3 },
  avatarConfirmAction: { flex: 1, paddingHorizontal: 10 },
  avatarRemoveConfirm: { backgroundColor: '#A8334A' },
  noteCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, padding: 14 },
  noteText: { flex: 1, flexShrink: 1 },
  noteEmoji: { fontSize: 20 },
  editorPreview: {
    minHeight: 220,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#17142A',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 8,
    overflow: 'hidden',
  },
  previewAura: { position: 'absolute', width: 195, height: 195, borderRadius: 100 },
  previewLabel: { color: colors.purpleLight, fontSize: 9, fontWeight: '900', letterSpacing: 1.2 },
  previewName: { color: colors.text, fontSize: 18, fontWeight: '900' },
  previewHint: { color: colors.muted, fontSize: 10 },
  editorPanel: { padding: 16, gap: 13 },
  fieldLabel: { color: colors.text, fontSize: 12, fontWeight: '800', marginTop: 3 },
  nameInput: {
    height: 45,
    paddingHorizontal: 13,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    color: colors.text,
    fontSize: 13,
  },
  validationError: { color: colors.red, fontSize: 11, marginTop: -7 },
  emojiChoices: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  emojiChoice: { width: 51, height: 51, borderRadius: 15, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border },
  emojiChoiceActive: { backgroundColor: '#2A204D', borderColor: colors.purple },
  emojiChoiceText: { fontSize: 28 },
  toneChoices: { flexDirection: 'row', gap: 14, paddingVertical: 2 },
  toneChoice: { width: 34, height: 34, borderRadius: 17, borderWidth: 2, borderColor: 'transparent' },
  toneChoiceActive: { borderColor: '#FFFFFF', transform: [{ scale: 1.12 }] },
  emoteContent: {
    flex: 1,
    paddingHorizontal: pageHorizontalPadding,
    paddingTop: 8,
    paddingBottom: 8,
    gap: 10,
  },
  emoteListScroll: { flex: 1 },
  emoteListContent: { gap: 14, paddingBottom: 20 },
  emoteStage: {
    minHeight: 286,
    borderRadius: 22,
    borderWidth: 1,
    padding: 17,
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
    gap: 8,
  },
  emoteStageGlow: {
    position: 'absolute',
    top: 44,
    width: 176,
    height: 176,
    borderRadius: 88,
    opacity: 0.18,
  },
  emoteStageLabel: { color: '#B9C8D1', fontSize: 9, fontWeight: '900', letterSpacing: 1.5 },
  emoteStageFigure: { height: 142, width: '100%', alignItems: 'center', justifyContent: 'center' },
  emoteStageCopy: { alignItems: 'center', gap: 3 },
  emoteStageName: { color: '#FFF', fontSize: 17, fontWeight: '900' },
  emoteStageSubtitle: { color: '#D5E0E5', fontSize: 11 },
  emotePlayButton: { alignSelf: 'stretch', borderRadius: 14 },
  emoteGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 11 },
  emoteCard: {
    width: '48.3%',
    height: 166,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#102531',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 10,
    paddingBottom: 11,
    overflow: 'hidden',
    gap: 3,
  },
  emoteFigureGlow: { position: 'absolute', width: 104, height: 104, borderRadius: 60, top: 40, opacity: 0.32 },
  emoteName: { color: '#FFF', fontSize: 12, fontWeight: '900' },
  emoteColorBar: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 5 },
  emotePreviewAction: { color: '#D6DDE3', fontSize: 8, fontWeight: '700', opacity: 0.85, marginTop: -4 },
  converterHero: { backgroundColor: '#163D4B', borderRadius: 21, padding: 19, gap: 8, borderWidth: 1, borderColor: '#2E6577' },
  converterHeroIcon: { color: colors.cyan, fontSize: 35, fontWeight: '900' },
  converterHeroTitle: { color: colors.text, fontWeight: '900', fontSize: 21 },
  converterHeroText: { color: '#CEE4E9', fontSize: 12, lineHeight: 18 },
  converterPanel: { padding: 16, gap: 13 },
  amountInputWrap: { height: 56, flexDirection: 'row', alignItems: 'center', backgroundColor: colors.background, borderWidth: 1, borderColor: colors.border, borderRadius: 15, paddingHorizontal: 14 },
  currencyMark: { color: colors.gold, fontSize: 16, fontWeight: '900', marginRight: 10 },
  amountInput: { flex: 1, color: colors.text, fontSize: 19, fontWeight: '800' },
  converterInputHint: { color: colors.muted, fontSize: 10 },
  amountPresets: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 8 },
  presetButton: { width: '31.5%', minHeight: 38, borderRadius: 11, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  presetButtonActive: { borderColor: colors.purple, backgroundColor: '#241B43' },
  presetText: { color: colors.muted, fontSize: 10, fontWeight: '700' },
  presetTextActive: { color: colors.purpleLight },
  estimateResult: { alignItems: 'center', paddingVertical: 18, marginTop: 3, borderTopWidth: 1, borderTopColor: colors.border, gap: 6 },
  estimateLabel: { color: colors.muted, fontSize: 9, fontWeight: '900', letterSpacing: 1.1 },
  estimateValue: { color: colors.green, fontWeight: '900', fontSize: 34, letterSpacing: -0.6 },
  estimateRate: { color: colors.muted, fontSize: 10 },
});

