import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, Spacing } from '@/constants/theme';
import { apiGet } from '@/lib/api';

type Item = { id: number; title: string; place: string; time: string; category: string };


export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Item[]>([]);

  useEffect(() => {
    apiGet(`/api/items${query ? `?q=${encodeURIComponent(query)}` : ''}`)
      .then(setResults)
      .catch(() => setResults([]));
  }, [query]);
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.heading}>Хайлт</Text>
      <TextInput style={styles.search} value={query} onChangeText={setQuery} placeholder="Зар, байршил, ангилал хайх..." placeholderTextColor="#98A2B3" />
      <ScrollView contentContainerStyle={[styles.feed, { paddingBottom: insets.bottom + BottomTabInset }]}>
        {results.map((item) => (
          <Pressable key={item.id} style={styles.card} onPress={() => router.push({ pathname: '/item/[id]', params: { id: String(item.id) } })}>
            <View style={styles.image} />
            <View style={styles.body}><Text style={styles.title}>{item.title}</Text><Text style={styles.place}>{item.place}</Text><Text style={styles.time}>{item.time}</Text></View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FC', paddingHorizontal: Spacing.three },
  heading: { height: 52, color: '#1A2A52', fontSize: 22, fontWeight: '800', textAlignVertical: 'center' },
  search: { height: 48, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E7EF', borderRadius: 12, paddingHorizontal: 14, marginBottom: 12 },
  feed: { gap: 10 },
  card: { height: 118, backgroundColor: '#FFFFFF', borderRadius: 14, padding: 10, flexDirection: 'row', gap: 12 },
  image: { width: 92, borderRadius: 12 },
  body: { flex: 1, justifyContent: 'center', gap: 5 },
  title: { color: '#1F2937', fontSize: 15, fontWeight: '700' },
  place: { color: '#667085', fontSize: 12 },
  time: { color: '#98A2B3', fontSize: 11 },
});
