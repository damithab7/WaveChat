import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { DarkTheme, NavigationContainer } from "@react-navigation/native";
import SplashScreen from "./src/screen/SplashScreen";
import SignUpScreen from "./src/screen/SignUpScreen";
import SignInScreen from "./src/screen/SignInScreen";
import HomeScreen from "./src/screen/HomeScreen";
import SettingsScreen from "./src/screen/SettingsScreen";
import ContactScreen from "./src/screen/ContactScreen";
import { ThemeProvider } from "./src/theme/ThemeProvider";
import { AlertNotificationRoot } from "react-native-alert-notification";
import { UserRegistrationProvider } from "./src/components/UserContext";
import WelcomeScreen from "./src/screen/WelcomeScreen";
import { SafeAreaProvider } from "react-native-safe-area-context";
import AvatarScreen from "./src/screen/AvatarScreen";

export type RootStack = {
  SplashScreen: undefined;
  SignUpScreen: undefined;
  HomeScreen: undefined;
  SettingsScreen: undefined;
  SignInScreen: undefined;
  ContactScreen: undefined;
  WelcomeScreen: undefined;
  AvatarScreen: undefined;
};

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <AlertNotificationRoot>
      <ThemeProvider>
        <UserRegistrationProvider>
          <NavigationContainer>
            <SafeAreaProvider style={{ backgroundColor: "black" }}>
              <Stack.Navigator
                initialRouteName="ContactScreen"
                screenOptions={{ animation: "slide_from_right" }}
              >
                <Stack.Screen
                  name="SplashScreen"
                  component={SplashScreen}
                  options={{ headerShown: false }}
                ></Stack.Screen>
                <Stack.Screen
                  name="WelcomeScreen"
                  component={WelcomeScreen}
                  options={{ headerShown: false }}
                ></Stack.Screen>
                <Stack.Screen
                  name="SignUpScreen"
                  component={SignUpScreen}
                  options={{ headerShown: false }}
                ></Stack.Screen>
                <Stack.Screen
                  name="SignInScreen"
                  component={SignInScreen}
                  options={{ headerShown: false }}
                ></Stack.Screen>
                <Stack.Screen
                  name="HomeScreen"
                  component={HomeScreen}
                  options={{ headerShown: false }}
                ></Stack.Screen>
                <Stack.Screen
                  name="SettingsScreen"
                  component={SettingsScreen}
                  options={{ headerShown: false }}
                ></Stack.Screen>
                <Stack.Screen
                  name="ContactScreen"
                  component={ContactScreen}
                  options={{ headerShown: false }}
                ></Stack.Screen>
                <Stack.Screen
                  name="AvatarScreen"
                  component={AvatarScreen}
                  options={{ headerShown: false }}
                ></Stack.Screen>
              </Stack.Navigator>
            </SafeAreaProvider>
          </NavigationContainer>
        </UserRegistrationProvider>
      </ThemeProvider>
    </AlertNotificationRoot>
  );
}
