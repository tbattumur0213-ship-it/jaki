import { router } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, FindItColors, Spacing } from '@/constants/theme';
import { CATEGORIES } from '@/lib/api';
import { DEMO_LISTINGS } from '@/data/demo-listings';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Бүх зар');

  const { width } = useWindowDimensions();
  const columns = width >= 680 ? 3 : 2;

  const normalizedQuery = query.trim().toLowerCase();
  const items = DEMO_LISTINGS.filter((item) => {
    const matchesCategory = category === 'Бүх зар' || item.category === category;
    const matchesQuery = !normalizedQuery || [item.title, item.place, item.category].some((value) => value.toLowerCase().includes(normalizedQuery));
    return matchesCategory && matchesQuery;
  });

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>FindIt</Text>
          <Text style={styles.brand}>Хайж буй зүйлаа ол.</Text>
        </View>
        <Pressable style={styles.searchButton} onPress={() => router.push('/search')}>
          <Text style={styles.searchIcon}>⌕</Text>
        </Pressable>
      </View>

      <View style={styles.searchWrap}><Text style={styles.searchIcon}>⌕</Text><TextInput value={query} onChangeText={setQuery} placeholder="Нэр, ангилал, байршил" style={styles.search} /></View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categories}>
        {['Бүх зар', ...CATEGORIES].map((name) => (
          <Pressable key={name} style={[styles.categoryChip, category === name && styles.categoryChipActive]} onPress={() => setCategory(name)}>
            <Text style={[styles.categoryText, category === name && styles.categoryTextActive]}>{name}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {items.length === 0 && (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}><Text style={styles.emptyIconText}>⌕</Text></View>
          <Text style={styles.emptyTitle}>Зар олдсонгүй</Text>
          <Text style={styles.emptyText}>Өөр түлхүүр үг эсвэл ангилал сонгоно уу.</Text>
          <Pressable style={styles.emptyButton} onPress={() => router.push('/post')}><Text style={styles.emptyButtonText}>Өөрөө зар нийтлэх</Text></Pressable>
        </View>
      )}

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.feed, { paddingBottom: insets.bottom + BottomTabInset + Spacing.three }]}>
        <View style={[styles.grid, { columnGap: width >= 680 ? 12 : 8 }]}>
        {items.map((item) => (
          <Pressable key={item.id} style={[styles.card, { width: (width - Spacing.three * 2 - (columns - 1) * (width >= 680 ? 12 : 8)) / columns }]} onPress={() => router.push({ pathname: '/item/[id]', params: { id: String(item.id) } })}>
            {item.image ? <Image source={{ uri: item.image }} style={styles.itemImage} resizeMode="cover" /> : <View style={[styles.itemImage, styles.imagePlaceholder]}><Text style={styles.placeholderText}>{item.category?.slice(0, 2).toUpperCase()}</Text></View>}
            <View style={styles.cardBody}>
              <View style={styles.badges}>
                <Text style={styles.categoryBadge}>{item.category}</Text>
                <Text style={styles.conditionBadge}>{item.condition || 'Боломжийн'}</Text>
              </View>
              <Text numberOfLines={2} style={styles.title}>{item.title}</Text>
              <Text style={styles.price}>{item.price ? `${Number(item.price).toLocaleString()}₮` : 'Үнэ тохиролцоно'}</Text>
              <Text numberOfLines={1} style={styles.place}>{item.place}</Text>
            </View>
          </Pressable>
        ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: FindItColors.background },
  header: { height: 72, paddingHorizontal: Spacing.three, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: { color: FindItColors.primary, fontSize: 13, fontWeight: '800', marginBottom: 2 },
  brand: { color: '#1A2A52', fontSize: 22, fontWeight: '800' },
  searchButton: { width: 42, height: 42, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E7EF', alignItems: 'center', justifyContent: 'center' },
  searchIcon: { color: '#2859D6', fontSize: 18, fontWeight: '800' },
  searchWrap: { height: 48, marginHorizontal: Spacing.three, marginBottom: 10, borderRadius: 12, borderWidth: 1, borderColor: '#E3E7EF', backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, gap: 8 },
  search: { flex: 1, height: 46, color: '#1F2937' },
  categories: { gap: 8, paddingHorizontal: Spacing.three, paddingBottom: 10 },
  categoryChip: { height: 38, borderRadius: 12, borderWidth: 1, borderColor: '#E3E7EF', backgroundColor: '#FFFFFF', paddingHorizontal: 13, justifyContent: 'center' },
  categoryChipActive: { backgroundColor: FindItColors.secondary, borderColor: FindItColors.secondary },
  categoryText: { color: '#667085', fontSize: 12, fontWeight: '700' },
  categoryTextActive: { color: '#FFFFFF' },
  feed: { paddingHorizontal: Spacing.three },
  grid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 10 },
  card: { minHeight: 238, backgroundColor: FindItColors.card, borderRadius: 18, padding: 8, gap: 8, borderWidth: 1, borderColor: FindItColors.border, shadowColor: '#182747', shadowOpacity: 0.055, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  itemImage: { width: '100%', height: 150, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  imagePlaceholder: { backgroundColor: '#DCE5F5' },
  placeholderText: { color: '#46536A', fontSize: 22, fontWeight: '800' },
  cardBody: { flex: 1, justifyContent: 'center', gap: 5 },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginBottom: 1 },
  categoryBadge: { color: FindItColors.secondary, backgroundColor: '#EFEAFF', borderRadius: 8, paddingHorizontal: 7, paddingVertical: 4, fontSize: 9, fontWeight: '800' },
  conditionBadge: { color: '#087D69', backgroundColor: '#DCF8F1', borderRadius: 8, paddingHorizontal: 7, paddingVertical: 4, fontSize: 9, fontWeight: '800' },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  condition: { color: '#2859D6', backgroundColor: '#EAF0FF', borderRadius: 8, paddingHorizontal: 7, paddingVertical: 3, fontSize: 10, fontWeight: '800' },
  title: { color: '#1F2937', fontSize: 15, fontWeight: '700' },
  price: { color: '#2859D6', fontSize: 15, fontWeight: '800' },
  place: { color: '#667085', fontSize: 12 },
  time: { color: '#98A2B3', fontSize: 10 },
  error: { color: '#B42318', marginHorizontal: Spacing.three, marginVertical: 8 },
  empty: { marginHorizontal: Spacing.three, marginTop: 36, alignItems: 'center', padding: 24, borderRadius: 16, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#EEF1F6' },
  emptyIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#FFF1DE', alignItems: 'center', justifyContent: 'center' },
  emptyIconText: { color: '#C86B12', fontSize: 20, fontWeight: '800' },
  emptyTitle: { color: '#1F2937', fontSize: 16, fontWeight: '800', marginTop: 12 },
  emptyText: { color: '#667085', fontSize: 13, textAlign: 'center', marginTop: 4 },
  emptyButton: { height: 42, borderRadius: 10, backgroundColor: '#2859D6', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 14, marginTop: 14 },
  emptyButtonText: { color: '#FFFFFF', fontWeight: '800', fontSize: 13 },
});
