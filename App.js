import { StatusBar } from 'expo-status-bar';
import 'react-native-gesture-handler';
import AppNavigator from './app/navigation/AppNavigator';

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <AppNavigator />
    </>
  );
}