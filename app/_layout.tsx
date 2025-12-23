import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#25292e' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen name="camera" options={{ title: 'Foto e Vídeo' }} />
      <Stack.Screen name="face" options={{ title: 'Reconhecimento Facial' }} />
      <Stack.Screen name="qrcode" options={{ title: 'Leitor QR Code' }} />
    </Stack>
  );
}