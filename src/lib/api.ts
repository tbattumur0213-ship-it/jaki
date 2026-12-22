import Constants from 'expo-constants';
import { Platform } from 'react-native';

const hostUri = Constants.expoConfig?.hostUri;
const host = hostUri ? hostUri.split(':')[0] : 'localhost';

export const API_URL = Platform.OS === 'web'
  ? 'http://localhost:8000'
  : `http://${host}:8000`;

export async function apiGet(path: string) {
  const response = await fetch(`${API_URL}${path}`);
  if (!response.ok) throw new Error(await response.text());
  return response.json();
}

export type Listing = {
  id: number;
  title: string;
  place: string;
  description: string;
  category: string;
  price?: number;
  phone?: string;
  condition?: string;
  image?: string;
  time: string;
  owner_id?: number;
  owner_name?: string;
  views?: number;
};

export const CATEGORIES = ['Электрон бараа', 'Автомашин', 'Үл хөдлөх', 'Хувцас', 'Гэр ахуй', 'Үйлчилгээ', 'Бусад'];

export async function apiPostForm(path: string, fields: Record<string, string>, files?: { uri: string; name: string; type: string }[]) {
  const form = new FormData();
  Object.entries(fields).forEach(([key, value]) => form.append(key, value));

  if (files?.[0]) {
    form.append('image', {
      uri: files[0].uri,
      name: files[0].name,
      type: files[0].type,
    } as unknown as Blob);
  }

  const response = await fetch(`${API_URL}${path}`, { method: 'POST', body: form });
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Server request failed');
  }
  return response.json();
}
