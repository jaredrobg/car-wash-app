import { useFonts } from 'expo-font';
// import { Stack } from 'expo-router';
import { RouteProp } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import 'react-native-reanimated';
import LoginScreen from './(auth)/LoginScreen';
import UserDashboard from './(tabs)/UserDashboard';



export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }
  
  const Stack = createNativeStackNavigator();

  return (
        <Stack.Navigator 
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="Inicio">
          <Stack.Screen name="Inicio" component={LoginScreen} options={{ headerShown: false }}/>
          <Stack.Screen 
          name="UserDashboard" 
          component={UserDashboard}
          options={({route}) =>({
            title:'Inicio',
          })} 
          />
        </Stack.Navigator>
  );
}