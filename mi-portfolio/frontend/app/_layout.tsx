import { Stack } from 'expo-router';
import 'react-native-reanimated'; // Importante para las animaciones

export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}