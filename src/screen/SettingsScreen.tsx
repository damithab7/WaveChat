import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThemeOption, useTheme } from "../theme/ThemeProvider";
import { StatusBar } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useLayoutEffect } from "react";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { Ionicons } from "@expo/vector-icons";
import { useUserProfile } from "../socket/UseUserProfile";

const options: ThemeOption[] = ["light", "dark", "system"];
type SettingScreenProp = NativeStackNavigationProp<RootStack, "SettingsScreen">;
export default function SettingsScreen() {
  const { preference, applied, setPreference } = useTheme();
  const navigation = useNavigation<SettingScreenProp>();
  const userProfile = useUserProfile();

  const bgColor = applied === "dark" ? "#00B8DB" : "#00B8DB";
  useLayoutEffect(() => {
    navigation.setOptions({
      title: "Settings",
      headerLeft: () => (
        <TouchableOpacity
          className="justify-center items-center me-4"
          onPress={() => {
            navigation.navigate("HomeScreen");
          }}
        >
          <Ionicons name="arrow-back-sharp" size={24} color={bgColor} />
        </TouchableOpacity>
      ),
      headerStyle: {
        backgroundColor: applied === "dark" ? "black" : "white",
      },
      headerTintColor: applied === "dark" ? "white" : "black",
    });
  }, [navigation, applied]);
  return (
    <SafeAreaView
      className="flex-1 dark:border-t-hairline dark:border-t-gray-400"
      edges={["right", "left"]}
    >
      <StatusBar hidden={false} />
      <View className="flex-1 bg-white dark:bg-black">
        <TouchableOpacity className="flex-row items-center py-4 px-4 bg-gray-50 dark:bg-black my-0.5" onPress={
          ()=>{
            navigation.navigate("ProfileScreen");
          }
        }>
          <View className="h-16 w-16 rounded-full justify-center items-center relative">
            <Image
              source={{ uri: userProfile?.profileImage}}
              className="h-full w-full rounded-full"
            />
          </View>
          <View className="flex-1 ms-4">
            <Text className="font-medium text-xl text-gray-700 dark:text-white">
               {userProfile?.firstName} {userProfile?.lastName}
            </Text>
            <Text className="text-base text-black dark:text-gray-300">{userProfile?.countryCode} {userProfile?.contactNo}</Text>
          </View>
        </TouchableOpacity>

        <Text className="font-medium mt-3 text-lg text-slate-900 dark:text-slate-100 px-5">
          Choose App Theme
        </Text>
        <View className="flex-row gap-x-3 mt-2 px-5">
          {options.map((option) => (
            <TouchableOpacity
              key={option}
              className={` py-2 px-5 rounded-full mb-2  ${
                preference === option ? "bg-cyan-600" : "bg-gray-200"
              }`}
              onPress={() => setPreference(option)}
            >
              <Text
                className={`text-center font-medium ${
                  applied === "dark" ? "text-black" : "text-white"
                }`}
              >
                {/* ex: light => l => L ====> slice(1) ==> Light */}
                {/* ex: dark => d => D ====> slice(1) ==> Dark */}
                {/* ex: system => s => S ====> slice(1) ==> System */}
                {option.charAt(0).toUpperCase() + option.slice(1)}
                {/* ex: light ==> after charAt => ight => slice(1) => ight */}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}
