import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, Spacing } from '@/constants/theme';
import { apiPostForm, CATEGORIES } from '@/lib/api';

export default function PostScreen() {
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState('');
  const [place, setPlace] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('Бусад');
  const [condition, setCondition] = useState('Шинэ');
  const [images, setImages] = useState<ImagePicker.ImagePickerAsset[]>([]);
  const [submitting, setSubmitting] = useState(false);

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8, allowsMultipleSelection: true, selectionLimit: 5 - images.length });
    if (!result.canceled) setImages((current) => [...current, ...result.assets].slice(0, 5));
  }

  async function submitPost() {
    if (!title.trim() || !place.trim() || !description.trim() || !phone.trim()) {
      Alert.alert('FindIt', 'Нэр, байршил, утас, тайлбарыг бөглөнө үү');
      return;
    }
    setSubmitting(true);
    try {
      await apiPostForm('/api/items', { title: title.trim(), place: place.trim(), description: description.trim(), category, price: price || '0', phone: phone.trim(), condition }, images.map((image) => ({
        uri: image.uri,
        name: image.fileName || 'findit-image.jpg',
        type: image.mimeType || 'image/jpeg',
      })));
      setTitle(''); setPlace(''); setDescription(''); setPrice(''); setPhone(''); setCategory('Бусад'); setCondition('Шинэ'); setImages([]);
      Alert.alert('FindIt', 'Зар амжилттай нийтлэгдлээ', [{ text: 'ОК', onPress: () => router.replace('/') }]);
    } catch (error) {
      Alert.alert('Алдаа', error instanceof Error ? error.message : 'Серверт холбогдож чадсангүй');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.heading}>Шинэ зар</Text>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.form, { paddingBottom: insets.bottom + BottomTabInset + 18 }]}>
        <Text style={styles.label}>Зарын нэр</Text>
        <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Жишээ: iPhone 15 Pro" />
        <Text style={styles.label}>Ангилал</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {CATEGORIES.map((name) => (
            <Pressable key={name} style={[styles.chip, category === name && styles.chipActive]} onPress={() => setCategory(name)}>
              <Text style={[styles.chipText, category === name && styles.chipTextActive]}>{name}</Text>
            </Pressable>
          ))}
        </ScrollView>
        <View style={styles.row}>
          <View style={styles.field}><Text style={styles.label}>Үнэ</Text><TextInput style={styles.input} value={price} onChangeText={setPrice} placeholder="0" keyboardType="numeric" /></View>
          <View style={styles.field}><Text style={styles.label}>Төлөв</Text><View style={styles.conditionRow}>{['Шинэ', 'Хуучин'].map((name) => <Pressable key={name} style={[styles.condition, condition === name && styles.conditionActive]} onPress={() => setCondition(name)}><Text style={[styles.conditionText, condition === name && styles.conditionTextActive]}>{name}</Text></Pressable>)}</View></View>
        </View>
        <Text style={styles.label}>Байршил</Text>
        <TextInput style={styles.input} value={place} onChangeText={setPlace} placeholder="Хот, дүүрэг, хороолол" />
        <Text style={styles.label}>Утасны дугаар</Text>
        <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="9911 2233" keyboardType="phone-pad" />
        <Text style={styles.label}>Дэлгэрэнгүй тайлбар</Text>
        <TextInput style={[styles.input, styles.description]} value={description} onChangeText={setDescription} placeholder="Бараа, үйлчилгээний нөхцөл, онцлог..." multiline textAlignVertical="top" />
        <Text style={styles.label}>Зураг <Text style={styles.labelHint}>({images.length}/5)</Text></Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.images}>
          {images.map((image, index) => <View key={image.uri} style={styles.previewWrap}><Image source={{ uri: image.uri }} style={styles.preview} /><Pressable style={styles.removeImage} onPress={() => setImages((current) => current.filter((_, imageIndex) => imageIndex !== index))}><Text style={styles.removeImageText}>×</Text></Pressable></View>)}
          {images.length < 5 && <Pressable style={styles.addImage} onPress={pickImage}><Text style={styles.addImageIcon}>＋</Text><Text style={styles.secondaryText}>Зураг нэмэх</Text></Pressable>}
        </ScrollView>
        <Pressable style={[styles.primaryButton, submitting && styles.disabled]} disabled={submitting} onPress={submitPost}>
          <Text style={styles.primaryText}>{submitting ? 'Нийтлэх...' : 'Зар нийтлэх'}</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FC', paddingHorizontal: Spacing.three },
  heading: { height: 52, color: '#1A2A52', fontSize: 22, fontWeight: '800', textAlignVertical: 'center' },
  form: { gap: 10 },
  label: { color: '#344054', fontSize: 13, fontWeight: '700', marginTop: 4 },
  labelHint: { color: '#98A2B3', fontWeight: '600' },
  input: { height: 48, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E7EF', borderRadius: 12, paddingHorizontal: 14, color: '#1F2937' },
  description: { height: 128, paddingTop: 14 },
  chips: { gap: 8, paddingBottom: 2 },
  chip: { height: 38, borderRadius: 12, borderWidth: 1, borderColor: '#E3E7EF', backgroundColor: '#FFFFFF', paddingHorizontal: 13, justifyContent: 'center' },
  chipActive: { backgroundColor: '#2859D6', borderColor: '#2859D6' },
  chipText: { color: '#667085', fontSize: 12, fontWeight: '700' },
  chipTextActive: { color: '#FFFFFF' },
  row: { flexDirection: 'row', gap: 10 },
  field: { flex: 1, gap: 6 },
  conditionRow: { height: 48, flexDirection: 'row', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E7EF', borderRadius: 12, padding: 4 },
  condition: { flex: 1, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  conditionActive: { backgroundColor: '#EAF0FF' },
  conditionText: { color: '#667085', fontSize: 12, fontWeight: '700' },
  conditionTextActive: { color: '#2859D6' },
  images: { gap: 8 },
  previewWrap: { position: 'relative' },
  preview: { width: 112, height: 112, borderRadius: 12, backgroundColor: '#E7ECF5' },
  removeImage: { position: 'absolute', right: 6, top: 6, width: 24, height: 24, borderRadius: 12, backgroundColor: '#1F2937', alignItems: 'center', justifyContent: 'center' },
  removeImageText: { color: '#FFFFFF', fontSize: 16, lineHeight: 18 },
  addImage: { width: 112, height: 112, borderRadius: 12, borderWidth: 1, borderColor: '#CBD6EA', backgroundColor: '#EAF0FF', alignItems: 'center', justifyContent: 'center', gap: 4 },
  addImageIcon: { color: '#2859D6', fontSize: 26 },
  secondaryText: { color: '#2859D6', fontWeight: '700', fontSize: 12 },
  primaryButton: { height: 50, borderRadius: 12, backgroundColor: '#2859D6', alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  disabled: { opacity: 0.6 },
  primaryText: { color: '#FFFFFF', fontWeight: '800' },
});
