import { Tabs } from 'expo-router';
import { CirclePlus, Home, MessageCircle, Search, UserRound } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const tabs = [
  { name: 'index', label: 'Нүүр', icon: Home },
  { name: 'search', label: 'Хайлт', icon: Search },
  { name: 'post', label: 'Нэмэх', icon: CirclePlus, featured: true },
  { name: 'messages', label: 'Чат', icon: MessageCircle },
  { name: 'profile', label: 'Профайл', icon: UserRound },
] as const;

type FindItTabBarProps = {
  state: {
    index: number;
    routes: { key: string; name: string }[];
  };
  navigateToTab: (routeKey: string) => void;
};

function FindItTabBar({ state, navigateToTab }: FindItTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrapper, { paddingBottom: insets.bottom }]}>
      <View style={styles.bar}>
        {tabs.map((tab) => {
          const index = state.routes.findIndex((route) => route.name === tab.name);
          const route = state.routes[index];
          const focused = index >= 0 && state.index === index;
          const Icon = tab.icon;

          const onPress = () => {
            if (route) navigateToTab(route.key);
          };

          const onLongPress = () => {
            if (route) navigateToTab(route.key);
          };

          if ('featured' in tab && tab.featured) {
            return (
              <Pressable key={tab.name} accessibilityRole="tab" accessibilityState={{ selected: focused }} accessibilityLabel={tab.label} onPress={onPress} onLongPress={onLongPress} style={styles.tab}>
                <View style={[styles.featuredIcon, focused && styles.featuredIconActive]}>
                  <Icon size={24} color="#FFFFFF" strokeWidth={2.2} />
                </View>
                <Text style={[styles.label, focused && styles.labelActive]}>{tab.label}</Text>
              </Pressable>
            );
          }

          return (
            <Pressable key={tab.name} accessibilityRole="tab" accessibilityState={{ selected: focused }} accessibilityLabel={tab.label} onPress={onPress} onLongPress={onLongPress} style={styles.tab}>
              <Icon size={23} color={focused ? '#2859D6' : '#98A2B3'} strokeWidth={focused ? 2.4 : 2} />
              <Text style={[styles.label, focused && styles.labelActive]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function AppTabs() {
  return (
    <Tabs
      tabBar={(props) => <FindItTabBar {...props} />}
      screenOptions={{ headerShown: false, animation: 'shift' }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="search" />
      <Tabs.Screen name="post" />
      <Tabs.Screen name="messages" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#FFFFFF',
  },
  bar: {
    height: 68,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EEF1F6',
  },
  tab: {
    flex: 1,
    height: 68,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  label: {
    color: '#98A2B3',
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '700',
  },
  labelActive: {
    color: '#2859D6',
  },
  featuredIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#2859D6',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -14,
    shadowColor: '#2859D6',
    shadowOpacity: 0.22,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  featuredIconActive: {
    backgroundColor: '#1948C0',
  },
});
