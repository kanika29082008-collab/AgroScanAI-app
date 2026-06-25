import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

const COLORS = {
  primary: '#1D9E75', primaryDark: '#0F6E56',
  danger: '#A32D2D', dangerLight: '#FCEBEB',
  success: '#3B6D11', successLight: '#EAF3DE',
  white: '#FFFFFF', background: '#F8F9FA',
  text: '#222222', textSecondary: '#888888',
};

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, Farmer 👋</Text>
          <Text style={styles.subtitle}>Monitor your crops with AI</Text>
        </View>
        <View style={styles.headerIcon}>
          <Ionicons name="leaf" size={28} color={COLORS.white} />
        </View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>Scan your crops today 🌾</Text>
          <Text style={styles.heroText}>AI-powered disease detection using Computer Vision + Deep Learning</Text>
        </View>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>24</Text>
            <Text style={styles.statLabel}>Total Scans</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statNum, { color: COLORS.danger }]}>3</Text>
            <Text style={styles.statLabel}>Active Alerts</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statNum, { color: COLORS.success }]}>21</Text>
            <Text style={styles.statLabel}>Healthy</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { backgroundColor: COLORS.primary, padding: 20, paddingTop: 40, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greeting: { fontSize: 22, fontWeight: 'bold', color: COLORS.white },
  subtitle: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  headerIcon: { backgroundColor: 'rgba(255,255,255,0.2)', padding: 8, borderRadius: 12 },
  heroCard: { margin: 16, backgroundColor: COLORS.primaryDark, borderRadius: 16, padding: 20 },
  heroTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.white },
  heroText: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 6 },
  statsRow: { flexDirection: 'row', marginHorizontal: 16, gap: 10 },
  statBox: { flex: 1, backgroundColor: COLORS.white, borderRadius: 12, padding: 14, alignItems: 'center' },
  statNum: { fontSize: 22, fontWeight: 'bold', color: COLORS.primary },
  statLabel: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },
});