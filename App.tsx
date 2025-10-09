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
import { useContext } from "react";
import { AuthContext, AuthProvider } from "./src/components/AuthProvider";
import HomeTabs from "./src/screen/HomeTabs";
import SingleChatScreen from "./src/screen/SingleChatScreen";
import ProfileScreen from "./src/screen/ProfileScreen";
import NewChatScreen from "./src/screen/NewChatScreen";
import NewContactScreen from "./src/screen/NewContactScreen";
import SignOutScreen from "./src/screen/SignOut";
import { WebSocketProvider } from "./src/socket/WebSocketProvider";
import StatusScreen from "./src/screen/StatusScreen";
import PassKeyScreen from "./src/screen/PassKeyScreen";

export type RootStack = {
  SplashScreen: undefined;
  SignUpScreen: undefined;
  HomeScreen: undefined;
  SettingsScreen: undefined;
  SignInScreen: undefined;
  ContactScreen: undefined;
  WelcomeScreen: undefined;
  AvatarScreen: undefined;
  SingleChatScreen: {
    chatId: number;
    friendName: string;
    lastSeenTime: string;
    profileImage: string;
  };
  NewChatScreen: undefined;
  NewContactScreen: undefined;
  SignOutScreen: undefined;
  ProfileScreen: undefined;
  PassKeyScreen: undefined;
};

const Stack = createNativeStackNavigator<RootStack>();

function ChatApp() {
  const auth = useContext(AuthContext);
  return (
    <WebSocketProvider userId={auth ? Number(auth.userId) : 0}>
      <ThemeProvider>
        <UserRegistrationProvider>
          <NavigationContainer>
            <SafeAreaProvider className="bg-white dark:bg-black" >
              <Stack.Navigator
                initialRouteName="SplashScreen"
                screenOptions={{ animation: "slide_from_right"}}
              >
                {auth?.isLoading ? (
                  <Stack.Screen
                    name="SplashScreen"
                    component={SplashScreen}
                    options={{ headerShown: false }}
                  />
                ) : auth?.userId === null ? (
                  <Stack.Group>
                    <Stack.Screen
                      name="WelcomeScreen"
                      component={WelcomeScreen}
                      options={{ headerShown: false }}
                    />
                    <Stack.Screen
                      name="SignUpScreen"
                      component={SignUpScreen}
                      options={{ headerShown: false }}
                    />
                    <Stack.Screen
                      name="ContactScreen"
                      component={ContactScreen}
                      options={{ headerShown: false }}
                    />
                    <Stack.Screen
                      name="PassKeyScreen"
                      component={PassKeyScreen}
                      options={{ headerShown: false }}
                    />
                    <Stack.Screen
                      name="AvatarScreen"
                      component={AvatarScreen}
                      options={{ headerShown: false }}
                    />
                    <Stack.Screen
                      name="SignInScreen"
                      component={SignInScreen}
                      options={{ headerShown: false }}
                    />
                  </Stack.Group>
                ) : (
                  <Stack.Group>
                    <Stack.Screen
                      name="HomeScreen"
                      component={HomeTabs}
                      options={{ headerShown: false }}
                    />
                    <Stack.Screen
                      name="SingleChatScreen"
                      component={SingleChatScreen}
                    />
                    <Stack.Screen
                      name="ProfileScreen"
                      component={ProfileScreen}
                    />
                    <Stack.Screen
                      name="SettingsScreen"
                      component={SettingsScreen}
                    />
                    <Stack.Screen
                      name="NewChatScreen"
                      component={NewChatScreen}
                    />
                    <Stack.Screen
                      name="NewContactScreen"
                      component={NewContactScreen}
                    />
                    <Stack.Screen
                      name="SignOutScreen"
                      component={SignOutScreen}
                      options={{headerShown: false}}
                    />
                  </Stack.Group>
                )}
              </Stack.Navigator>
            </SafeAreaProvider>
          </NavigationContainer>
        </UserRegistrationProvider>
      </ThemeProvider>
    </WebSocketProvider>
  );
}

export default function App() {
  return (
    <AlertNotificationRoot>
      <AuthProvider>
        <ChatApp />
      </AuthProvider>
    </AlertNotificationRoot>
  );
}
