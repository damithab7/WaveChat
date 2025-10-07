import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useContext, useLayoutEffect, useState } from "react";
import { useTheme } from "../theme/ThemeProvider";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather, Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useUserProfile } from "../socket/UseUserProfile";
import { uploadProfileImage } from "../api/UserService";
import { AuthContext } from "../components/AuthProvider";

type ProfileScreenProp = NativeStackNavigationProp<RootStack, "ProfileScreen">;
export default function ProfileScreen() {
  const navigation = useNavigation<ProfileScreenProp>();
  const { applied } = useTheme();
  const userProfile = useUserProfile();

  const bgColor = applied === "dark" ? "#00B8DB" : "#00B8DB";

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "My Profile",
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

  const [image, setImage] = useState<string | null>(null);
  const auth = useContext(AuthContext);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
      uploadProfileImage(String(auth ? auth.userId : 0), result.assets[0].uri);
    }
  };
  return (
    <SafeAreaView
      className="flex-1 items-center justify-center bg-white dark:bg-black"
      edges={["left", "right"]}
    >
      <View className="flex-1 mt-10 w-full p-5">
        <View className="items-center ">
          {image ? (
            <Image
              className="w-40 h-40 rounded-full border-gray-300 border-2"
              source={{ uri: image }}
            />
          ) : (
            <Image
              className="w-40 h-40 rounded-full border-gray-300 border-2"
              source={{ uri: userProfile?.profileImage }}
            />
          )}
        </View>
        <View className="my-1">
          <TouchableOpacity
            className="justify-center items-center h-12"
            onPress={() => {
              pickImage();
            }}
          >
            <Text className="font-bold text-cyan-600 text-lg">
              Edit Profile
            </Text>
          </TouchableOpacity>
        </View>
        <View className="justify-start flex-col gap-y-2 my-3">
          <View className="flex-row gap-x-3 items-center">
            <Feather name="user" size={24} color={bgColor} />
            <Text className="font-bold text-lg text-black dark:text-white">
              Name
            </Text>
          </View>
          <Text className="font-semibold text-base text-black dark:text-white">
            {userProfile?.firstName} {userProfile?.lastName}
          </Text>
        </View>
        <View className="justify-start flex-col gap-y-2 my-3">
          <View className="flex-row gap-x-3 items-center">
            <Feather name="phone" size={24} color={bgColor} />
            <Text className="font-bold text-lg text-black dark:text-white">
              Phone
            </Text>
          </View>
          <Text className="font-semibold text-base text-black dark:text-white">
            {userProfile?.countryCode} {userProfile?.contactNo}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
