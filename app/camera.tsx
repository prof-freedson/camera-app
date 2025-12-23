import { CameraView, useCameraPermissions } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CameraScreen() {
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [facing, setFacing] = useState<'front' | 'back'>('back');
  const [photo, setPhoto] = useState<any>(null);

  useEffect(() => {
    (async () => {
      // Solicita permissões de uso da câmera e acesso à galeria de mídia ao iniciar
      const cameraStatus = await requestPermission();
      const mediaStatus = await MediaLibrary.requestPermissionsAsync(true);
      setHasPermission(cameraStatus.granted && mediaStatus.status === 'granted');
    })();
  }, []);

  if (!permission) return <View />;
  if (!permission.granted) return <Text>Sem acesso à câmera/galeria</Text>;

  // Função para tirar foto
  async function takePicture() {
    if (cameraRef.current) {
      // Usa a referência da câmera para capturar a imagem com qualidade máxima
      const data = await cameraRef.current.takePictureAsync({
        quality: 1,
      });
      // Salva os dados da foto no estado para exibir o preview
      setPhoto(data);
    }
  }

  // Função para salvar foto
  async function savePicture() {
    if (photo) {
      try {
        // Cria um ativo na biblioteca de mídia (galeria) do dispositivo usando a URI da foto
        await MediaLibrary.createAssetAsync(photo.uri);
        Alert.alert('Sucesso', 'Foto salva na galeria!');
        setPhoto(null);
      } catch (e) {
        console.log(e);
      }
    }
  }

  if (photo) {
    return (
      <View style={styles.container}>
        <Image source={{ uri: photo.uri }} style={styles.preview} />
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={() => setPhoto(null)}>
            <Text style={styles.text}>Descartar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={savePicture}>
            <Text style={styles.text}>Salvar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing} ref={cameraRef}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              setFacing(
                facing === 'back'
                  ? 'front'
                  : 'back'
              );
            }}>
            <Text style={styles.text}>Trocar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, styles.captureBtn]} onPress={takePicture}>
            <View style={styles.innerBtn} />
          </TouchableOpacity>

          <View style={styles.spacer} />
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
  preview: { flex: 1, resizeMode: 'contain' },
  buttonContainer: {
    flex: 1,
    backgroundColor: 'transparent',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    marginBottom: 40,
  },
  button: {
    alignItems: 'center',
    marginBottom: 10,
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 8,
  },
  captureBtn: {
    width: 70, height: 70, borderRadius: 35, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center'
  },
  innerBtn: {
    width: 60, height: 60, borderRadius: 30, backgroundColor: '#fff', borderWidth: 2, borderColor: '#000'
  },
  text: { fontSize: 18, color: 'white' },
  spacer: { width: 50 }
});