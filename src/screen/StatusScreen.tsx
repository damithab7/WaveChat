import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { useLayoutEffect, useState } from "react";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "../../App";
import { useTheme } from "../theme/ThemeProvider";
import { useUserProfile } from "../socket/UseUserProfile";
import * as ImagePicker from "expo-image-picker";

type StatusScreenProp = NativeStackNavigationProp<RootStack, "HomeScreen">;

export default function StatusScreen() {
  const { applied } = useTheme();
  const textColor = applied === "dark" ? "#fff" : "#000";
  const bgColor = applied === "dark" ? "#000" : "#fff";

    const [image, setImage] = useState<string | null>(null);

    const pickImage = async () => {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });
      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
    };

  const userProfile = useUserProfile();

  const navigation = useNavigation<StatusScreenProp>();
  useLayoutEffect(() => {
    navigation.setOptions({
      title: "",
      headerLeft: () => (
        <View className="items-center flex-row gap-x-2 bg-white dark:bg-black">
          <View className="flex-col">
            <Text className="text-2xl font-medium text-black dark:text-white">
              Status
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
        <TouchableOpacity className="flex-row items-center py-2 px-4 bg-gray-50 dark:bg-black my-0.5" onPress={()=>{
          pickImage();
        }}>
          <View className="h-16 w-16 rounded-full justify-center items-center relative">
            <Image
              source={{
                uri: `${userProfile?.profileImage}`,
              }}
              className="h-full w-full rounded-full"
            />
            <View className="absolute bottom-0 right-0 bg-cyan-500 rounded-full h-6 w-6 justify-center items-center border-2 border-white dark:border-black">
              <Ionicons name="add" size={16} color="white" />
            </View>
          </View>
          <View className="flex-1 ms-4">
            <Text className="font-medium text-xl text-gray-700 dark:text-white">
              My Status
            </Text>
            <Text className="text-base text-black dark:text-white">
              Add your status
            </Text>
          </View>
        </TouchableOpacity>

        <View className="mt-4 px-4">
          <Text className="font-semibold text-base text-black dark:text-white">
            Recent updates
          </Text>
        </View>
      </View>

      <View className="mt-2">
        <TouchableOpacity className="flex-row items-center py-2 px-4 bg-gray-50 dark:bg-black my-0.5">
          <View className="h-16 w-16 rounded-full justify-center items-center relative">
            <Image
              source={{
                uri: `https://ui-avatars.com/api/?name=Gy+Rtatus&background=c7d2fe`,
              }}
              className="h-full w-full rounded-full"
            />
          </View>
          <View className="flex-1 ms-4">
            <Text className="font-medium text-xl text-gray-700 dark:text-white">
              George Russel
            </Text>
            <Text className="text-base text-black dark:text-white">
              Congratulations Max!
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      <TouchableOpacity className="absolute bg-cyan-600 bottom-7 right-10 h-14 w-14 rounded-2xl items-center justify-center shadow-lg">
        <Ionicons name="camera" size={26} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
