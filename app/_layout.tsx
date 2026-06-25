import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function Layout() {
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: '#1D9E75',
      tabBarInactiveTintColor: '#888888',
      tabBarStyle: { backgroundColor: '#fff', height: 60, paddingBottom: 5 },
      headerShown: false,
    }}>
      <Tabs.Screen name="index" options={{ href: null }} />
      <Tabs.Screen name="home" options={{
        title: 'Home',
        tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} />,
      }} />
      <Tabs.Screen name="scan" options={{
        title: 'Scan',
        tabBarIcon: ({ color, size }) => <Ionicons name="camera-outline" size={size} color={color} />,
      }} />
      <Tabs.Screen name="history" options={{
        title: 'History',
        tabBarIcon: ({ color, size }) => <Ionicons name="time-outline" size={size} color={color} />,
      }} />
    </Tabs>
  );
}