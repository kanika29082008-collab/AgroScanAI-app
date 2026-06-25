import { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const history = [
  { id: '1', crop: 'Tomato', emoji: '🍅', disease: 'Early Blight', date: 'Today 9:30 AM', status: 'danger', conf: 87 },
  { id: '2', crop: 'Corn', emoji: '🌽', disease: 'No disease', date: 'Yesterday', status: 'success', conf: 95 },
  { id: '3', crop: 'Potato', emoji: '🥔', disease: 'Late Blight', date: 'Jun 19', status: 'danger', conf: 91 },
  { id: '4', crop: 'Wheat', emoji: '🌾', disease: 'Rust Disease', date: 'Jun 18', status: 'danger', conf: 83 },
  { id: '5', crop: 'Basil', emoji: '🌿', disease: 'No disease', date: 'Jun 17', status: 'success', conf: 97 },
];

export default function HistoryScreen() {
  const [filter, setFilter] = useState('All');
  const filtered = history.filter(i => filter === 'All' ? true : filter === 'Disease' ? i.status === 'danger' : i.status === 'success');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📋 Scan History</Text>
        <Text style={styles.subtitle}>{history.length} total scans</Text>
      </View>
      <ScrollView style={{ padding: 16 }}>
        <View style={styles.filterRow}>
          {['All', 'Disease', 'Healthy'].map(f => (
            <TouchableOpacity key={f} style={[styles.filterBtn, filter === f && styles.filterActive]} onPress={() => setFilter(f)}>
              <Text style={[styles.filterText, filter === f && { color: '#fff' }]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {filtered.map(item => (
          <View key={item.id} style={styles.card}>
            <View style={[styles.emoji, { backgroundColor: item.status === 'danger' ? '#FCEBEB' : '#EAF3DE' }]}>
              <Text style={{ fontSize: 24 }}>{item.emoji}</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.crop}>{item.crop}</Text>
              <Text style={{ color: item.status === 'danger' ? '#A32D2D' : '#3B6D11', fontSize: 13 }}>{item.disease}</Text>
              <Text style={{ color: '#888', fontSize: 11 }}>{item.date}</Text>
            </View>
            <Text style={{ color: item.status === 'danger' ? '#A32D2D' : '#3B6D11', fontWeight: 'bold' }}>{item.conf}%</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { backgroundColor: '#1D9E75', padding: 20, paddingTop: 40 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 13, color: 'rgba(255,255,255,0.8)' },
  filterRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  filterBtn: { paddingHorizontal: 16, paddingVertical: 7, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: '#eee' },
  filterActive: { backgroundColor: '#1D9E75', borderColor: '#1D9E75' },
  filterText: { fontSize: 13, color: '#888' },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, flexDirection: 'row', alignItems: 'center' },
  emoji: { width: 48, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  crop: { fontSize: 15, fontWeight: '600', color: '#222' },
});