import { StatusBar } from "expo-status-bar";
import "../../global.css";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../theme/ThemeProvider";

type Props = NativeStackNavigationProp<RootStack, "SplashScreen">;

export default function WelcomeScreen() {

  const navigation = useNavigation<Props>();

  const {applied} = useTheme();

  const logo = 
    applied === "dark"
    ? require("../../assets/logo_dark_2.png") : require("../../assets/logo_light_2.png");

  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-purple-700">

      <View>
        <Image
          source={logo}
          style={{ height: 120, width: 200 }}
        />
        <StatusBar hidden={true} />
      </View>

      <View className="mt-10 mb-20 justify-center items-center text-center px-10">
         <Text className="text-4xl font-bold text-white">Welcome to WaveChat</Text>
         <Text className="text-sm text-gray-100">Unlimited Free messages and calls</Text>
      </View>

      <View className="absolute bottom-20 w-full px-10">
         <Pressable className="rounded-full bg-white h-10 items-center justify-center" onPress={()=>{
            navigation.replace("SignUpScreen");
         }}>
            <Text className="font-bold text-base text-purple-600">Start Now</Text>
         </Pressable>
      </View>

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
