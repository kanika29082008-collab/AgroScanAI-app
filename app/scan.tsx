import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { ActivityIndicator, Alert, Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const GROQ_API_KEY = process.env.EXPO_PUBLIC_GROQ_API_KEY;

const CROPS = [
  { id: '1', name: 'Tomato', emoji: '🍅' },
  { id: '2', name: 'Corn', emoji: '🌽' },
  { id: '3', name: 'Potato', emoji: '🥔' },
  { id: '4', name: 'Wheat', emoji: '🌾' },
  { id: '5', name: 'Rice', emoji: '🌿' },
  { id: '6', name: 'Soybean', emoji: '🫘' },
];

export default function ScanScreen() {
  const [image, setImage] = useState<any>(null);
  const [crop, setCrop] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed');
      return;
    }
    const res = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
      base64: true,
    });
    if (!res.canceled) {
      console.log('Base64 length:', res.assets[0].base64?.length);
      setImage(res.assets[0]);
      setResult(null);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed');
      return;
    }
    const res = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
      base64: true,
    });
    if (!res.canceled) {
      setImage(res.assets[0]);
      setResult(null);
    }
  };

  const analyze = async () => {
    if (!image || !crop) {
      Alert.alert('Select image and crop type first!');
      return;
    }
    if (!image.base64) {
      Alert.alert('Error', 'Please pick image again from gallery');
      return;
    }
    if (!GROQ_API_KEY) {
      Alert.alert('Error', 'API key missing. Check your .env setup.');
      return;
    }
    setLoading(true);
    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'meta-llama/llama-4-scout-17b-16e-instruct',
          messages: [{
            role: 'user',
            content: [
              {
                type: 'image_url',
                image_url: { url: `data:image/jpeg;base64,${image.base64}` }
              },
              {
                type: 'text',
                text: `Analyze this ${crop.name} crop leaf image. Return JSON only: {"disease": "name or Healthy", "confidence": 0-100, "severity": "Low/Medium/High/None", "recommendations": ["tip1","tip2","tip3"]}`
              }
            ]
          }],
          max_tokens: 500,
        }),
      });

      const data = await response.json();
      console.log('API Response:', JSON.stringify(data));
      const text = data.choices[0].message.content;
      const clean = text.replace(/```json|```/g, '').trim();
      setResult(JSON.parse(clean));
    } catch (e: any) {
      console.log('Error:', e);
      Alert.alert('Error', e.message || 'Analysis failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📷 Scan Crop</Text>
        <Text style={styles.subtitle}>Upload or capture leaf image</Text>
      </View>
      <ScrollView style={{ padding: 16 }}>
        {image ? (
          <View>
            <Image source={{ uri: image.uri }} style={styles.previewImg} />
            <TouchableOpacity onPress={() => { setImage(null); setResult(null); }} style={styles.removeBtn}>
              <Text style={{ color: '#A32D2D' }}>✕ Remove</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.uploadArea}>
            <Ionicons name="leaf-outline" size={48} color="rgba(255,255,255,0.5)" />
            <Text style={{ color: 'rgba(255,255,255,0.6)', marginTop: 10 }}>No image selected</Text>
          </View>
        )}

        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.btnOutline} onPress={pickImage}>
            <Ionicons name="images-outline" size={20} color="#1D9E75" />
            <Text style={{ color: '#1D9E75', fontWeight: '600' }}>Gallery</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnFill} onPress={takePhoto}>
            <Ionicons name="camera-outline" size={20} color="#fff" />
            <Text style={{ color: '#fff', fontWeight: '600' }}>Camera</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Select Crop</Text>
        <View style={styles.cropGrid}>
          {CROPS.map(c => (
            <TouchableOpacity
              key={c.id}
              style={[styles.cropItem, crop?.id === c.id && styles.cropSelected]}
              onPress={() => setCrop(c)}
            >
              <Text style={{ fontSize: 24 }}>{c.emoji}</Text>
              <Text style={{ fontSize: 11, color: crop?.id === c.id ? '#1D9E75' : '#888' }}>{c.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {result && (
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>
              {result.disease === 'Healthy' ? '✅' : '⚠️'} {result.disease}
            </Text>
            <Text style={styles.resultConf}>Confidence: {result.confidence}% | Severity: {result.severity}</Text>
            {result.recommendations?.map((r: string, i: number) => (
              <Text key={i} style={styles.recItem}>• {r}</Text>
            ))}
          </View>
        )}

        <TouchableOpacity
          style={[styles.analyzeBtn, (!image || !crop) && { backgroundColor: '#aaa' }]}
          onPress={analyze}
          disabled={loading || !image || !crop}
        >
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' }}>🔍 Analyze Crop</Text>}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { backgroundColor: '#1D9E75', padding: 20, paddingTop: 40 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 13, color: 'rgba(255,255,255,0.8)' },
  uploadArea: { backgroundColor: '#2a2a2a', borderRadius: 16, height: 180, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  previewImg: { width: '100%', height: 200, borderRadius: 16, marginBottom: 8 },
  removeBtn: { alignItems: 'center', marginBottom: 12 },
  btnRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  btnOutline: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderWidth: 1.5, borderColor: '#1D9E75', borderRadius: 12, padding: 12, backgroundColor: '#fff' },
  btnFill: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#1D9E75', borderRadius: 12, padding: 12 },
  sectionTitle: { fontSize: 15, fontWeight: '600', color: '#222', marginBottom: 12 },
  cropGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  cropItem: { width: '30%', backgroundColor: '#fff', borderRadius: 12, padding: 10, alignItems: 'center', borderWidth: 1.5, borderColor: 'transparent' },
  cropSelected: { borderColor: '#1D9E75', backgroundColor: '#E1F5EE' },
  resultCard: { backgroundColor: '#FCEBEB', borderRadius: 14, padding: 16, marginBottom: 16 },
  resultTitle: { fontSize: 18, fontWeight: 'bold', color: '#A32D2D', marginBottom: 4 },
  resultConf: { fontSize: 13, color: '#A32D2D', marginBottom: 8 },
  recItem: { fontSize: 13, color: '#333', marginBottom: 4 },
  analyzeBtn: { backgroundColor: '#1D9E75', borderRadius: 14, padding: 16, alignItems: 'center', marginBottom: 30 },
});
