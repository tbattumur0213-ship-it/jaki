import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Spacing } from '@/constants/theme';
import { apiPostForm } from '@/lib/api';

export default function PostScreen() {
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState('');
  const [place, setPlace] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<ImagePicker.ImagePickerAsset | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 });
    if (!result.canceled) setImage(result.assets[0]);
  }

  async function submitPost() {
    if (!title.trim() || !place.trim() || !description.trim()) {
      Alert.alert('FindIt', 'Бүх талбарыг бөглөнө үү');
      return;
    }
    setSubmitting(true);
    try {
      await apiPostForm('/api/items', { title: title.trim(), place: place.trim(), description: description.trim(), category: 'БУСАД' }, image ? {
        uri: image.uri,
        name: image.fileName || 'findit-image.jpg',
        type: image.mimeType || 'image/jpeg',
      } : undefined);
      setTitle(''); setPlace(''); setDescription(''); setImage(null);
      Alert.alert('FindIt', 'Зар амжилттай нийтлэгдлээ');
    } catch (error) {
      Alert.alert('Алдаа', error instanceof Error ? error.message : 'Серверт холбогдож чадсангүй');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.heading}>Шинэ зар</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Зарын нэр" />
      <TextInput style={styles.input} value={place} onChangeText={setPlace} placeholder="Байршил" />
      <TextInput style={[styles.input, styles.description]} value={description} onChangeText={setDescription} placeholder="Дэлгэрэнгүй тайлбар" multiline textAlignVertical="top" />
      {image && <Image source={{ uri: image.uri }} style={styles.preview} />}
      <Pressable style={styles.secondaryButton} onPress={pickImage}><Text style={styles.secondaryText}>{image ? 'Өөр зураг сонгох' : 'Зураг сонгох'}</Text></Pressable>
      <Pressable style={styles.primaryButton} disabled={submitting} onPress={submitPost}>
        <Text style={styles.primaryText}>{submitting ? 'Нийтлэх...' : 'Зар нийтлэх'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FC', paddingHorizontal: Spacing.three, gap: 12 },
  heading: { height: 52, color: '#1A2A52', fontSize: 22, fontWeight: '800', textAlignVertical: 'center' },
  input: { height: 48, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E7EF', borderRadius: 12, paddingHorizontal: 14 },
  description: { height: 140, paddingTop: 14 },
  secondaryButton: { height: 48, borderRadius: 12, backgroundColor: '#EAF0FF', alignItems: 'center', justifyContent: 'center' },
  secondaryText: { color: '#2459D3', fontWeight: '700' },
  primaryButton: { height: 48, borderRadius: 12, backgroundColor: '#2459D3', alignItems: 'center', justifyContent: 'center' },
  primaryText: { color: '#FFFFFF', fontWeight: '800' },
  preview: { width: '100%', height: 120, borderRadius: 12 },
});
