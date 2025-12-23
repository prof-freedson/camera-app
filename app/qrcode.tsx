import { CameraView, useCameraPermissions } from 'expo-camera';
import React, { useEffect, useState } from 'react';
import { Button, Linking, StyleSheet, Text, View } from 'react-native';

export default function QRCodeScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    if (permission && !permission.granted) {
      requestPermission();
    }
  }, [permission]);

  // Função disparada quando um código de barras/QR Code é lido com sucesso
  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    setScanned(true); // Pausa o scanner para não ler múltiplas vezes o mesmo código
    // Tenta abrir se for um link válido
    if (data.startsWith('http')) {
      alert(`QR Code detectado! Abrindo: ${data}`);
      Linking.openURL(data).catch(err => console.error("Erro ao abrir URL", err));
    } else {
      alert(`Bar code tipo ${type} escaneado: ${data}`);
    }
  };

  if (!permission) return <Text>Solicitando permissão...</Text>;
  if (!permission.granted) return <Text>Sem acesso à câmera</Text>;

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
      >
        <View style={styles.overlay}>
          <View style={styles.scanFrame} />
          <Text style={styles.instruction}>Aponte para um QR Code</Text>
        </View>
      </CameraView>

      {scanned && (
        <View style={styles.resetContainer}>
          <Button title={'Escanear Novamente'} onPress={() => setScanned(false)} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  overlay: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  scanFrame: { width: 200, height: 200, borderWidth: 2, borderColor: '#fff' },
  instruction: { marginTop: 20, color: '#fff', fontSize: 18, backgroundColor: 'rgba(0,0,0,0.6)', padding: 5 },
  resetContainer: { position: 'absolute', bottom: 40, width: '100%', paddingHorizontal: 50 }
});