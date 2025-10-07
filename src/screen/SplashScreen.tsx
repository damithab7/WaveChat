import { StatusBar } from "expo-status-bar";
import "../../global.css";
import { Image, StyleSheet, Text, View } from "react-native";
import { useEffect } from "react";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../theme/ThemeProvider";
import { useWebSocketPing } from "../socket/UseWebSocketPing";

type Props = NativeStackNavigationProp<RootStack, "SplashScreen">;

export default function SplashScreen() {

  const navigation = useNavigation<Props>();

  const opacity = useSharedValue(0);

  useWebSocketPing(60000); // 1000 * 60 * 4

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 3000 });

    const timer = setTimeout(()=>{
      // navigation.replace("WelcomeScreen");
    }, 3000);

    return() =>{
      clearInterval(timer);
    };
    
  }, [navigation, opacity]);

  const animtedStyle = useAnimatedStyle(() => {
    return { opacity: opacity.value };
  });

  const {applied} = useTheme();

  const logo = 
    applied === "dark"
    ? require("../../assets/logo_dark_2.png") : require("../../assets/logo_light_2.png");

  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-white dark:bg-black">

      <Animated.View style={animtedStyle}>
        <Image
          source={logo}
          style={{ height: 120, width: 200 }}
        />
        <StatusBar hidden={true} />
      </Animated.View>

      <Animated.View className="absolute bottom-10">
        <View className="justify-center items-center">
          <Text className="text-xs font-bold text-gray-500">
            POWERED BY: {process.env.EXPO_PUBLIC_APP_OWNER}
          </Text>
          <Text className="text-xs font-bold text-gray-500">
            VERSION: {process.env.EXPO_PUBLIC_APP_VERSION}
          </Text>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  companyName: {
    color: "#475569",
    fontWeight: "bold",
    fontSize: 12,
  },
  appVersion: {
    color: "#475569",
    fontWeight: "bold",
    fontSize: 10,
  },
  bottomContainer: {
    position: "absolute",
    bottom: 20,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
