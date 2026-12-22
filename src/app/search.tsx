import { router } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, Spacing } from '@/constants/theme';
import { CATEGORIES } from '@/lib/api';
import { DEMO_LISTINGS } from '@/data/demo-listings';

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Бүх зар');
  const [condition, setCondition] = useState('Бүх төлөв');
  const [sort, setSort] = useState('latest');

  const normalizedQuery = query.trim().toLowerCase();
  let results = DEMO_LISTINGS.filter((item) => {
    const matchesQuery = !normalizedQuery || [item.title, item.place, item.category].some((value) => value.toLowerCase().includes(normalizedQuery));
    const matchesCategory = category === 'Бүх зар' || item.category === category;
    const matchesCondition = condition === 'Бүх төлөв' || item.condition === condition;
    return matchesQuery && matchesCategory && matchesCondition;
  });
  if (sort === 'price_asc') results = [...results].sort((a, b) => (a.price || 0) - (b.price || 0));
  if (sort === 'price_desc') results = [...results].sort((a, b) => (b.price || 0) - (a.price || 0));
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.heading}>Хайлт</Text>
      <TextInput style={styles.search} value={query} onChangeText={setQuery} placeholder="Зар, байршил, ангилал хайх..." placeholderTextColor="#98A2B3" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
        {["Бүх зар", ...CATEGORIES].map((name) => <Pressable key={name} style={[styles.chip, category === name && styles.chipActive]} onPress={() => setCategory(name)}><Text style={[styles.chipText, category === name && styles.chipTextActive]}>{name}</Text></Pressable>)}
      </ScrollView>
      <View style={styles.sortRow}>{['Бүх төлөв', 'Шинэ', 'Хуучин'].map((name) => <Pressable key={name} style={[styles.sortChip, condition === name && styles.sortChipActive]} onPress={() => setCondition(name)}><Text style={[styles.sortText, condition === name && styles.sortTextActive]}>{name}</Text></Pressable>)}</View>
      <View style={styles.sortRow}>{[{ key: 'latest', name: 'Сүүлд нэмэгдсэн' }, { key: 'price_asc', name: 'Үнэ өсөх' }, { key: 'price_desc', name: 'Үнэ буурах' }].map((item) => <Pressable key={item.key} style={[styles.sortChip, sort === item.key && styles.sortChipActive]} onPress={() => setSort(item.key)}><Text style={[styles.sortText, sort === item.key && styles.sortTextActive]}>{item.name}</Text></Pressable>)}</View>
      <ScrollView contentContainerStyle={[styles.feed, { paddingBottom: insets.bottom + BottomTabInset }]}>
        {results.map((item) => (
          <Pressable key={item.id} style={styles.card} onPress={() => router.push({ pathname: '/item/[id]', params: { id: String(item.id) } })}>
            {item.image ? <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" /> : <View style={[styles.image, styles.imagePlaceholder]}><Text style={styles.placeholderText}>{item.category?.slice(0, 2).toUpperCase()}</Text></View>}
            <View style={styles.body}><Text numberOfLines={2} style={styles.title}>{item.title}</Text><Text style={styles.price}>{item.price ? `${Number(item.price).toLocaleString()}₮` : 'Үнэ тохиролцоно'}</Text><Text style={styles.place}>{item.place}</Text><Text style={styles.time}>{item.time}</Text></View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FC', paddingHorizontal: Spacing.three },
  heading: { height: 52, color: '#1A2A52', fontSize: 22, fontWeight: '800', textAlignVertical: 'center' },
  search: { height: 48, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E7EF', borderRadius: 12, paddingHorizontal: 14, marginBottom: 10 },
  filters: { gap: 8, paddingBottom: 8 },
  chip: { height: 36, borderRadius: 12, borderWidth: 1, borderColor: '#E3E7EF', backgroundColor: '#FFFFFF', paddingHorizontal: 12, justifyContent: 'center' },
  chipActive: { backgroundColor: '#2859D6', borderColor: '#2859D6' },
  chipText: { color: '#667085', fontSize: 12, fontWeight: '700' },
  chipTextActive: { color: '#FFFFFF' },
  sortRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  sortChip: { height: 34, borderRadius: 10, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E7EF', paddingHorizontal: 10, justifyContent: 'center' },
  sortChipActive: { backgroundColor: '#EAF0FF', borderColor: '#BFD0F7' },
  sortText: { color: '#667085', fontSize: 11, fontWeight: '700' },
  sortTextActive: { color: '#2859D6' },
  feed: { gap: 10 },
  card: { height: 118, backgroundColor: '#FFFFFF', borderRadius: 14, padding: 10, flexDirection: 'row', gap: 12 },
  image: { width: 92, borderRadius: 12 },
  imagePlaceholder: { backgroundColor: '#DCE5F5', alignItems: 'center', justifyContent: 'center' },
  placeholderText: { color: '#46536A', fontSize: 22, fontWeight: '800' },
  body: { flex: 1, justifyContent: 'center', gap: 4 },
  title: { color: '#1F2937', fontSize: 15, fontWeight: '700' },
  price: { color: '#2859D6', fontSize: 14, fontWeight: '800' },
  place: { color: '#667085', fontSize: 12 },
  time: { color: '#98A2B3', fontSize: 11 },
});
