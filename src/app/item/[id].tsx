import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Spacing } from '@/constants/theme';
import { API_URL, apiGet, apiPostForm, Listing } from '@/lib/api';
import { DEMO_LISTINGS } from '@/data/demo-listings';

export default function ItemDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const demoItem = DEMO_LISTINGS.find((listing) => listing.id === Number(id));
  const [item, setItem] = useState<Listing | null>(demoItem ?? null);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(!demoItem);

  useEffect(() => {
    if (demoItem) return;
    apiGet(`/api/items/${id}`)
      .then(setItem)
      .catch(() => setItem(null))
      .finally(() => setLoading(false));
  }, [id, demoItem]);

  async function toggleSaved() {
    if (!item) return;
    try {
      const result = await apiPostForm('/api/favorites/toggle', { user_id: '0', item_id: String(item.id) });
      setSaved(result.saved);
    } catch {
      Alert.alert('FindIt', 'Дуртай зарыг хадгалж чадсангүй');
    }
  }

  const callPhone = item?.phone?.replace(/[^0-9+]/g, '');

  async function reportItem() {
    if (!item) return;
    try {
      await apiPostForm('/api/reports', { item_id: String(item.id), reason: 'Хэрэглэгчийн гомдол' });
      Alert.alert('FindIt', 'Гомдлоо хүлээж авлаа');
    } catch {
      Alert.alert('FindIt', 'Гомдол илгээж чадсангүй');
    }
  }

  return (
    <ScrollView style={styles.page} contentContainerStyle={[styles.content, { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 24 }]}>
      <Pressable style={styles.back} onPress={() => router.back()}><Text style={styles.backText}>‹ Буцах</Text></Pressable>
      {loading && <ActivityIndicator color="#2459D3" style={{ marginTop: 40 }} />}
      {item && (
        <>
          {item.image ? (
            <Image source={{ uri: item.image.startsWith('http') ? item.image : `${API_URL}${item.image}` }} style={styles.image} resizeMode="cover" />
          ) : (
            <View style={styles.imagePlaceholder}><Text style={styles.category}>{item.category}</Text></View>
          )}
          <View style={styles.titleRow}><Text style={styles.title}>{item.title}</Text><Pressable style={[styles.saveButton, saved && styles.saveButtonActive]} onPress={toggleSaved}><Text style={[styles.saveText, saved && styles.saveTextActive]}>{saved ? '♥' : '♡'}</Text></Pressable></View>
          <Text style={styles.price}>{item.price ? `${Number(item.price).toLocaleString()}₮` : 'Үнэ тохиролцоно'}</Text>
          <View style={styles.meta}><Text style={styles.badge}>{item.condition || 'Шинэ'}</Text><Text style={styles.place}>{item.place}</Text><Text style={styles.time}>• {item.views || 0} үзэлт</Text></View>
          <Text style={styles.description}>{item.description}</Text>
          <View style={styles.seller}><View style={styles.avatar}><Text style={styles.avatarText}>{(item.owner_name || 'Х').charAt(0)}</Text></View><View><Text style={styles.sellerName}>{item.owner_name || 'Худалдагч'}</Text><Text style={styles.sellerMeta}>FindIt хэрэглэгч</Text></View></View>
          <View style={styles.actions}><Pressable style={styles.messageButton} onPress={() => router.push('/messages')}><Text style={styles.messageText}>Чатлах</Text></Pressable>{callPhone ? <Pressable style={styles.callButton} onPress={() => Linking.openURL(`tel:${callPhone}`)}><Text style={styles.callText}>Залгах</Text></Pressable> : null}</View>
          <Pressable onPress={reportItem}><Text style={styles.reportText}>Зарыг гомдоллох</Text></Pressable>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F5F7FC' },
  content: { paddingHorizontal: Spacing.three, gap: 14 },
  back: { height: 40, justifyContent: 'center' },
  backText: { color: '#2859D6', fontSize: 16, fontWeight: '700' },
  image: { width: '100%', height: 260, borderRadius: 16, backgroundColor: '#E7ECF5' },
  imagePlaceholder: { width: '100%', height: 260, borderRadius: 16, backgroundColor: '#DCE5F5', alignItems: 'center', justifyContent: 'center' },
  category: { color: '#46536A', fontSize: 32, fontWeight: '800' },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  title: { flex: 1, color: '#1F2937', fontSize: 24, fontWeight: '800' },
  saveButton: { width: 44, height: 44, borderRadius: 12, borderWidth: 1, borderColor: '#E3E7EF', backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  saveButtonActive: { backgroundColor: '#FFF1F1', borderColor: '#FECACA' },
  saveText: { color: '#667085', fontSize: 22 },
  saveTextActive: { color: '#DC2626' },
  price: { color: '#2859D6', fontSize: 22, fontWeight: '800' },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  badge: { color: '#2859D6', backgroundColor: '#EAF0FF', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4, fontSize: 11, fontWeight: '800' },
  place: { flex: 1, color: '#667085', fontSize: 13 },
  time: { color: '#98A2B3', fontSize: 12 },
  description: { color: '#344054', fontSize: 16, lineHeight: 24 },
  seller: { height: 72, borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#EEF1F6', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, gap: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#EAF0FF', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#2859D6', fontSize: 18, fontWeight: '800' },
  sellerName: { color: '#1F2937', fontSize: 14, fontWeight: '800' },
  sellerMeta: { color: '#98A2B3', fontSize: 12, marginTop: 3 },
  actions: { flexDirection: 'row', gap: 10 },
  messageButton: { flex: 1, height: 48, borderRadius: 12, backgroundColor: '#2859D6', alignItems: 'center', justifyContent: 'center' },
  messageText: { color: '#FFFFFF', fontWeight: '800' },
  callButton: { width: 104, height: 48, borderRadius: 12, backgroundColor: '#EAF0FF', alignItems: 'center', justifyContent: 'center' },
  callText: { color: '#2859D6', fontWeight: '800' },
  reportText: { color: '#98A2B3', textAlign: 'center', fontSize: 12, fontWeight: '700' },
});
