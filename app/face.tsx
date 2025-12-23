import { CameraView, useCameraPermissions } from 'expo-camera';
import React, { useRef, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function FaceScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);

  // State variables for face simulation
  const [detectedFace, setDetectedFace] = useState<{ id: string, name: string } | null>(null);
  const [registeredFaces, setRegisteredFaces] = useState<string[]>([]); // Array of registered IDs

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: 'center', margin: 20 }}>Precisamos de permissão para usar a câmera</Text>
        <TouchableOpacity onPress={requestPermission} style={styles.button}>
          <Text style={styles.text}>Conceder Permissão</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Simulations of face detection
  const handleDetectFace = async () => {
    if (cameraRef.current) {
      // Take a picture to "analyze"
      try {
        // We might not even need to take a picture to simulate detection if we just want the UX
        // But taking a picture makes it feel real.
        // const photo = await cameraRef.current.takePictureAsync();

        // Simulate logic:
        // 70% chance to detect a face
        const foundFace = Math.random() > 0.3;

        if (foundFace) {
          // Generate a random face ID
          const faceId = "face_" + Math.floor(Math.random() * 1000);
          const isRegistered = registeredFaces.length > 0 && Math.random() > 0.5; // Simulate sometimes finding a known one

          if (isRegistered) {
            const knownId = registeredFaces[0]; // Just pick the first for demo
            setDetectedFace({ id: knownId, name: "Usuário Registrado" });
            Alert.alert("Face Detectada", `Bem-vindo de volta! (ID: ${knownId})`);
          } else {
            setDetectedFace({ id: faceId, name: "Desconhecido" });
            Alert.alert("Face Detectada", "Rosto desconhecido encontrado.");
          }
        } else {
          setDetectedFace(null);
          Alert.alert("Nenhuma Face", "Não foi possível detectar um rosto.");
        }
      } catch (e) {
        console.log(e);
      }
    }
  };

  const handleRegisterFace = () => {
    if (detectedFace && detectedFace.name === "Desconhecido") {
      setRegisteredFaces([...registeredFaces, detectedFace.id]);
      setDetectedFace({ ...detectedFace, name: "Usuário Registrado" });
      Alert.alert("Sucesso", "Rosto cadastrado com sucesso!");
    } else if (!detectedFace) {
      Alert.alert("Erro", "Nenhum rosto detectado para cadastrar.");
    } else {
      Alert.alert("Info", "Este rosto já está cadastrado.");
    }
  };

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing="front" ref={cameraRef}>
        <View style={styles.overlay}>
          {detectedFace && (
            <View style={styles.faceBox}>
              <Text style={styles.faceId}>{detectedFace.name}</Text>
            </View>
          )}
        </View>

        <View style={styles.controls}>
          <TouchableOpacity style={styles.actionBtn} onPress={handleDetectFace}>
            <Text style={styles.btnText}>Detectar Face</Text>
          </TouchableOpacity>

          {detectedFace && detectedFace.name === "Desconhecido" && (
            <TouchableOpacity style={[styles.actionBtn, styles.registerBtn]} onPress={handleRegisterFace}>
              <Text style={styles.btnText}>Cadastrar Face</Text>
            </TouchableOpacity>
          )}
        </View>

      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
  button: {
    padding: 10,
    backgroundColor: 'blue',
    borderRadius: 5
  },
  text: { color: 'white' },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  faceBox: {
    borderWidth: 2,
    borderColor: '#00ff00',
    padding: 20,
    width: 200,
    height: 200,
    justifyContent: 'flex-end',
    alignItems: 'center'
  },
  faceId: {
    color: 'white',
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 5,
    marginBottom: -10
  },
  controls: {
    position: 'absolute',
    bottom: 40,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around'
  },
  actionBtn: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 8,
    minWidth: 120,
    alignItems: 'center'
  },
  registerBtn: {
    backgroundColor: '#4CAF50'
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16
  }
});