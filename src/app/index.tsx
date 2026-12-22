import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, Spacing } from '@/constants/theme';
import { apiGet } from '@/lib/api';

type Item = { id: number; title: string; place: string; time: string; category: string; image?: string };

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiGet('/api/items')
      .then(setItems)
      .catch((reason) => setError(reason instanceof Error ? reason.message : 'Серверт холбогдож чадсангүй'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.brand}>FindIt</Text>
        <Pressable style={styles.headerButton} onPress={() => router.push('/search')}>
          <Text style={styles.headerButtonText}>Бүх зар</Text>
        </Pressable>
      </View>

      {loading && <ActivityIndicator size="small" color="#2459D3" style={{ marginTop: 16 }} />}
      {!!error && <Text style={styles.error}>{error}</Text>}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.feed, { paddingBottom: insets.bottom + BottomTabInset + Spacing.three }]}>
        {items.map((item) => (
          <Pressable key={item.id} style={styles.card} onPress={() => router.push({ pathname: '/item/[id]', params: { id: String(item.id) } })}>
            <View style={[styles.itemImage, { backgroundColor: '#DCE5F5' }]}>
              <Text style={styles.category}>{item.category}</Text>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.place}>{item.place}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FC' },
  header: { height: 64, paddingHorizontal: Spacing.four, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { color: '#1A2A52', fontSize: 24, fontWeight: '800' },
  headerButton: { backgroundColor: '#EAF0FF', borderRadius: 10, paddingHorizontal: 14, height: 38, justifyContent: 'center' },
  headerButtonText: { color: '#2459D3', fontSize: 13, fontWeight: '700' },
  feed: { paddingHorizontal: Spacing.three, gap: 10 },
  card: { minHeight: 118, backgroundColor: '#FFFFFF', borderRadius: 14, padding: 10, flexDirection: 'row', gap: 12 },
  itemImage: { width: 92, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  category: { color: '#46536A', fontSize: 18, fontWeight: '800' },
  cardBody: { flex: 1, justifyContent: 'center', gap: 5 },
  title: { color: '#1F2937', fontSize: 15, fontWeight: '700' },
  place: { color: '#667085', fontSize: 12 },
  time: { color: '#98A2B3', fontSize: 11 },
  error: { color: '#B42318', marginHorizontal: Spacing.three, marginVertical: 8 },
});
