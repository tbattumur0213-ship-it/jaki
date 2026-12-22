import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Spacing } from '@/constants/theme';
import { apiPostForm } from '@/lib/api';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState<{ id: number; name: string; email: string } | null>(null);

  async function submitAuth() {
    try {
      const path = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const fields: Record<string, string> = mode === 'login'
        ? { email: email, password: password }
        : { name: name, email: email, password: password };
      const result = await apiPostForm(path, fields);
      setUser(result);
    } catch (error) {
      let message = 'Нэвтрэлт амжилтгүй';
      try { message = JSON.parse(error instanceof Error ? error.message : '{}').detail || message; } catch {}
      Alert.alert('FindIt', message);
    }
  }
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.profile}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{user ? user.name.charAt(0).toUpperCase() : 'Н'}</Text></View>
        <Text style={styles.name}>{user?.name || 'Нэргүй хэрэглэгч'}</Text>
        <Text style={styles.email}>{user?.email || 'user@findit.mn'}</Text>
      </View>
      {!user && (
        <>
          {mode === 'register' && <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Нэр" />}
          <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="Имэйл" autoCapitalize="none" keyboardType="email-address" />
          <TextInput style={styles.input} value={password} onChangeText={setPassword} placeholder="Нууц үг" secureTextEntry />
          <Pressable style={styles.primaryButton} onPress={submitAuth}><Text style={styles.primaryText}>{mode === 'login' ? 'Нэвтрэх' : 'Бүртгүүлэх'}</Text></Pressable>
          <Pressable onPress={() => setMode(mode === 'login' ? 'register' : 'login')}><Text style={styles.switchText}>{mode === 'login' ? 'Шинэ бүртгэл үүсгэх' : 'Бүртгэлтэй хэрэглэгчээр нэвтрэх'}</Text></Pressable>
        </>
      )}
      {user && <><View style={styles.stats}><View style={styles.stat}><Text style={styles.statValue}>0</Text><Text style={styles.statLabel}>Миний зар</Text></View><View style={styles.stat}><Text style={styles.statValue}>0</Text><Text style={styles.statLabel}>Хадгалсан</Text></View><View style={styles.stat}><Text style={styles.statValue}>0</Text><Text style={styles.statLabel}>Чат</Text></View></View><Pressable style={styles.primaryButton} onPress={() => setUser(null)}><Text style={styles.primaryText}>Гарах</Text></Pressable></>}
      <Pressable style={styles.secondaryButton} onPress={() => router.push('/post')}><Text style={styles.secondaryText}>Миний зарууд</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FC', paddingHorizontal: Spacing.three, gap: 12 },
  profile: { height: 180, backgroundColor: '#FFFFFF', borderRadius: 16, alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 8, borderWidth: 1, borderColor: '#EEF1F6' },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#EAF0FF', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#2459D3', fontSize: 28, fontWeight: '800' },
  name: { color: '#1F2937', fontSize: 16, fontWeight: '700' },
  email: { color: '#667085', fontSize: 12 },
  primaryButton: { height: 48, borderRadius: 12, backgroundColor: '#2459D3', alignItems: 'center', justifyContent: 'center' },
  primaryText: { color: '#FFFFFF', fontWeight: '800' },
  secondaryButton: { height: 48, borderRadius: 12, backgroundColor: '#EAF0FF', alignItems: 'center', justifyContent: 'center' },
  secondaryText: { color: '#2459D3', fontWeight: '700' },
  input: { height: 48, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E7EF', borderRadius: 12, paddingHorizontal: 14 },
  switchText: { color: '#2459D3', textAlign: 'center', fontWeight: '700' },
  stats: { height: 78, backgroundColor: '#FFFFFF', borderRadius: 14, borderWidth: 1, borderColor: '#EEF1F6', flexDirection: 'row', alignItems: 'center' },
  stat: { flex: 1, alignItems: 'center', gap: 4 },
  statValue: { color: '#2859D6', fontSize: 18, fontWeight: '800' },
  statLabel: { color: '#667085', fontSize: 11, fontWeight: '700' },
});
