import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tutorial Câmera Expo</Text>
      
      <TouchableOpacity style={styles.button} onPress={() => router.push('/camera')}>
        <Text style={styles.text}>1. Câmera (Foto/Vídeo)</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/face')}>
        <Text style={styles.text}>2. Reconhecimento Facial</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/qrcode')}>
        <Text style={styles.text}>3. Leitor QR Code</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 40 },
  button: { backgroundColor: '#4630eb', padding: 20, borderRadius: 10, marginBottom: 15, width: '80%' },
  text: { color: '#fff', textAlign: 'center', fontSize: 16, fontWeight: '600' }
});