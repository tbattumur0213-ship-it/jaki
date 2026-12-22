import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Spacing } from '@/constants/theme';
import { API_URL, apiGet } from '@/lib/api';

type Item = { id: number; title: string; place: string; description: string; category: string; time: string; image?: string };

export default function ItemDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const [item, setItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiGet(`/api/items/${id}`)
      .then(setItem)
      .catch(() => setItem(null))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <ScrollView style={styles.page} contentContainerStyle={[styles.content, { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 24 }]}>
      <Pressable style={styles.back} onPress={() => router.back()}><Text style={styles.backText}>‹ Буцах</Text></Pressable>
      {loading && <ActivityIndicator color="#2459D3" style={{ marginTop: 40 }} />}
      {item && (
        <>
          {item.image ? (
            <Image source={{ uri: `${API_URL}${item.image}` }} style={styles.image} />
          ) : (
            <View style={styles.imagePlaceholder}><Text style={styles.category}>{item.category}</Text></View>
          )}
          <Text style={styles.title}>{item.title}</Text>
          <View style={styles.meta}><Text style={styles.place}>{item.place}</Text><Text style={styles.time}>{item.time}</Text></View>
          <Text style={styles.description}>{item.description}</Text>
          <Pressable style={styles.messageButton} onPress={() => router.push('/messages')}><Text style={styles.messageText}>Эзэнтэй холбогдох</Text></Pressable>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F5F7FC' },
  content: { paddingHorizontal: Spacing.three, gap: 14 },
  back: { height: 40, justifyContent: 'center' },
  backText: { color: '#2459D3', fontSize: 16, fontWeight: '700' },
  image: { width: '100%', height: 260, borderRadius: 16, backgroundColor: '#E7ECF5' },
  imagePlaceholder: { width: '100%', height: 260, borderRadius: 16, backgroundColor: '#DCE5F5', alignItems: 'center', justifyContent: 'center' },
  category: { color: '#46536A', fontSize: 32, fontWeight: '800' },
  title: { color: '#1F2937', fontSize: 24, fontWeight: '800' },
  meta: { flexDirection: 'row', justifyContent: 'space-between' },
  place: { color: '#667085', fontSize: 14 },
  time: { color: '#98A2B3', fontSize: 13 },
  description: { color: '#344054', fontSize: 16, lineHeight: 24 },
  messageButton: { height: 48, borderRadius: 12, backgroundColor: '#2459D3', alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  messageText: { color: '#FFFFFF', fontWeight: '800' },
});
