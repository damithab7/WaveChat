import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import SplashScreen from "./src/screen/SplashScreen";
import SignUpScreen from "./src/screen/SignUpScreen";
import SignInScreen from "./src/screen/SignInScreen";
import HomeScreen from "./src/screen/HomeScreen";
import SettingsScreen from "./src/screen/SettingsScreen";
import ContactScreen from "./src/screen/ContactsScreen";

export type RootStack = {
  SplashScreen: undefined;
  SignUpScreen: undefined;
  HomeScreen: undefined;
  SettingsScreen: undefined;
  SignInScreen: undefined;
  ContactsScreen: undefined;
}

const Stack = createNativeStackNavigator();

export default function App(){
  return(
    <NavigationContainer>
      <Stack.Navigator initialRouteName="SplashScreen" screenOptions={{animation: 'fade'}}>
        <Stack.Screen name="SplashScreen" component={SplashScreen} options={{headerShown: false}}></Stack.Screen>
        <Stack.Screen name="SignUpScreen" component={SignUpScreen} options={{headerShown: false}}></Stack.Screen>
        <Stack.Screen name="SignInScreen" component={SignInScreen} options={{headerShown: false}}></Stack.Screen>
        <Stack.Screen name="HomeScreen" component={HomeScreen} options={{headerShown: false}}></Stack.Screen>
        <Stack.Screen name="SettingsScreen" component={SettingsScreen} options={{headerShown: false}}></Stack.Screen>
        <Stack.Screen name="ContactsScreen" component={ContactScreen} options={{headerShown: false}}></Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}