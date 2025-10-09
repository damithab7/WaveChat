import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "../../App";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useTheme } from "../theme/ThemeProvider";
import { useNavigation } from "@react-navigation/native";
import { useLayoutEffect } from "react";

type CallsScreenProp = NativeStackNavigationProp<RootStack, "HomeScreen">;

export default function CallsScreen() {
  const { applied } = useTheme();
  const textColor = applied === "dark" ? "#fff" : "#000";
  const bgColor = applied === "dark" ? "#000" : "#fff";
  const navigation = useNavigation<CallsScreenProp>();
  useLayoutEffect(() => {
    navigation.setOptions({
      title: "",
      headerLeft: () => (
        <View className="items-center flex-row gap-x-2">
          <View className="flex-col">
            <Text className="text-2xl font-medium text-black dark:text-white">
              Calls
            </Text>
          </View>
        </View>
      ),
      headerStyle: {
        backgroundColor: bgColor,
      },
    });
  }, [navigation]);
  return (
    <SafeAreaView
      className="flex-1 bg-white dark:bg-black dark:border-t-hairline dark:border-t-gray-400"
      edges={["right", "left"]}
    >
      <StatusBar hidden={false} />
      <View className="mt-2">
        <View className="px-4 mt-1">
          <Text className="font-semibold text-base text-black dark:text-white">
            Recent calls
          </Text>
        </View>
        <TouchableOpacity className="flex-row items-center py-2 px-4 dark:bg-black my-0.5">
          <View className="h-16 w-16 rounded-full justify-center items-center relative">
            <Image
              source={{
                uri: `https://ui-avatars.com/api/?name=My+Vtatus&background=c7d2fe`,
              }}
              className="h-full w-full rounded-full"
            />
            <View className="absolute bottom-0 right-0 bg-red-600 rounded-full h-6 w-6 justify-center items-center border-2 border-white dark:border-black">
              <Ionicons name="arrow-back" size={16} color="white" />
            </View>
          </View>
          <View className="flex-1 ms-4">
            <Text className="font-medium text-xl text-gray-700 dark:text-white">
              Max Verstappen
            </Text>
            <View className="absolute bottom-0 right-0 bg-cyan-500 rounded-full h-12 w-12 justify-center items-center border-2 border-white dark:border-black">
              <Ionicons name="call" size={16} color="white" />
            </View>
            <Text className="text-base dark:text-white">Today 10:47 AM</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity className="flex-row items-center py-2 px-4 dark:bg-black my-0.5">
          <View className="h-16 w-16 rounded-full justify-center items-center relative">
            <Image
              source={{
                uri: `https://ui-avatars.com/api/?name=Cy+Status&background=c7d2fe`,
              }}
              className="h-full w-full rounded-full"
            />
            <View className="absolute bottom-0 right-0 bg-cyan-600 rounded-full h-6 w-6 justify-center items-center border-2 border-white dark:border-black">
              <Ionicons name="arrow-forward" size={16} color="white" />
            </View>
          </View>
          <View className="flex-1 ms-4">
            <Text className="font-medium text-xl text-gray-700 dark:text-white">
              Carlos Sainz
            </Text>
            <View className="absolute bottom-0 right-0 bg-cyan-500 rounded-full h-12 w-12 justify-center items-center border-2 border-white dark:border-black">
              <Ionicons name="call" size={16} color="white" />
            </View>
            <Text className="text-base dark:text-white">Today 10:47 AM</Text>
          </View>
        </TouchableOpacity>
      </View>

      <TouchableOpacity className="absolute bg-cyan-600 bottom-7 right-10 h-14 w-14 rounded-2xl items-center justify-center shadow-lg">
        <Ionicons name="add" size={26} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
