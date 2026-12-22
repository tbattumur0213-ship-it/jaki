import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Spacing } from '@/constants/theme';
import { apiGet, apiPostForm } from '@/lib/api';

 type Message = { id: number; sender_name: string; text: string };

export default function MessagesScreen() {
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');

  async function sendMessage() {
    if (!text.trim()) return;
    await apiPostForm('/api/messages', { sender_name: 'Таны профайл', text: text.trim() });
    setText('');
    apiGet('/api/messages').then(setMessages).catch(() => setMessages([]));
  }

  useEffect(() => {
    apiGet('/api/messages').then(setMessages).catch(() => setMessages([]));
  }, []);
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.heading}>Мессеж</Text>
      {messages.map((message) => (
        <View key={message.id} style={styles.chat}><View><Text style={styles.name}>{message.sender_name}</Text><Text style={styles.preview}>{message.text}</Text></View></View>
      ))}
      <View style={styles.composer}>
        <TextInput style={styles.messageInput} value={text} onChangeText={setText} placeholder="Мессеж бичих..." />
        <Pressable style={styles.sendButton} onPress={sendMessage}><Text style={styles.sendText}>Илгээх</Text></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FC', paddingHorizontal: Spacing.three, gap: 10 },
  heading: { height: 52, color: '#1A2A52', fontSize: 22, fontWeight: '800', textAlignVertical: 'center' },
  chat: { height: 72, backgroundColor: '#FFFFFF', borderRadius: 12, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  name: { color: '#1F2937', fontSize: 15, fontWeight: '700' },
  preview: { color: '#98A2B3', fontSize: 12, marginTop: 4 },
  badge: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#2459D3', color: '#FFFFFF', textAlign: 'center', textAlignVertical: 'center', fontSize: 12, fontWeight: '700' },
  composer: { flexDirection: 'row', gap: 8, marginTop: 8 },
  messageInput: { flex: 1, height: 48, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E7EF', borderRadius: 12, paddingHorizontal: 14 },
  sendButton: { height: 48, borderRadius: 12, backgroundColor: '#2459D3', paddingHorizontal: 14, justifyContent: 'center' },
  sendText: { color: '#FFFFFF', fontWeight: '700' },
});
