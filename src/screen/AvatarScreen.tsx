import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import { useContext, useState } from "react";
import { useUserRegistration } from "../components/UserContext";
import { validateProfileImage } from "../util/Validation";
import { ALERT_TYPE, Toast } from "react-native-alert-notification";
import { createNewAccount } from "../api/UserService";
import { AntDesign } from "@expo/vector-icons";
import { AuthContext } from "../components/AuthProvider";

export default function AvatarScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const { userData, setUserData } = useUserRegistration();

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setUserData((previous) => ({
        ...previous,
        profileImage: result.assets[0].uri,
      }));
    }
  };

  const avatars = [
    require("../../assets/avatar/avatar_wave1.png"),
    require("../../assets/avatar/avatar_wave2.png"),
    require("../../assets/avatar/avatar_wave3.png"),
    require("../../assets/avatar/avatar_wave4.png"),
    require("../../assets/avatar/avatar_wave5.png"),
    require("../../assets/avatar/avatar_wave6.png"),
    require("../../assets/avatar/avatar_wave7.png"),
    require("../../assets/avatar/avatar_wave8.png"),
    require("../../assets/avatar/avatar_wave9.png"),
    require("../../assets/avatar/avatar_wave10.png"),
    require("../../assets/avatar/avatar_wave11.png"),
    require("../../assets/avatar/avatar_wave12.png"),
  ];

  const auth = useContext(AuthContext);

  return (
    <SafeAreaView className="bg-white flex-1 pt-5">
      <StatusBar hidden={true} />
      <View className="items-center flex-1">
        <View>
          <Image
            source={require("../../assets/logo_light_2.png")}
            style={{ height: 120, width: 200 }}
          />
        </View>
        <View className="items-center">
          <Text className="font-bold text-lg text-black">
            Choose a profile image
          </Text>
          <View className="items-center mt-2 h-72">
            <Pressable
              className="h-[100] w-[100] rounded-full bg-gray-200 justify-center items-center border-2 border-gray-600 
             border-solid my-3"
              onPress={pickImage}
            >
              {image ? (
                <Image
                  source={{ uri: image }}
                  className="h-[100] w-[100] rounded-full border-2 border-gray-600 
             border-solid"
                />
              ) : (
                <View className="items-center">
                  <AntDesign
                    name="camera"
                    size={30}
                    color="white"
                    style={{ color: "gray" }}
                  />
                </View>
              )}
            </Pressable>
            <Text className="text-base my-3 text-black font-bold">
              Or select an avatar
            </Text>
            <FlatList
              data={avatars}
              horizontal
              keyExtractor={(_, index) => index.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => {
                    setImage(Image.resolveAssetSource(item).uri);
                    setUserData((previous) => ({
                      ...previous,
                      profileImage: Image.resolveAssetSource(item).uri,
                    }));
                  }}
                >
                  <Image
                    source={item}
                    className="h-20 w-20 rounded-full mx-2 border-2 border-gray-200"
                  />
                </TouchableOpacity>
              )}
              contentContainerStyle={{ paddingHorizontal: 10 }}
              showsHorizontalScrollIndicator={false}
            />
          </View>
        </View>

        <View className="w-full px-5">
          <Pressable
            disabled={loading ? true : false}
            className="justify-center items-center bg-cyan-700 w-full h-12 rounded-full"
            onPress={async () => {
              const validProfile = validateProfileImage(
                userData.profileImage
                  ? { uri: userData.profileImage, type: "", fileSize: 0 }
                  : null
              );
              if (validProfile) {
                Toast.show({
                  type: ALERT_TYPE.WARNING,
                  title: "Warning",
                  textBody: "Select a profile image or an avatar",
                });
              } else {
                try {
                  setLoading(true);
                  const response = await createNewAccount(userData);
                  console.log("What?");
                  if (response.status) {
                    const id = response.userId;
                    console.log(id);
                    if (auth) {
                      await auth.signUp(String(id)); 
                      // navigation.replace("HomeScreen");
                    }
                  } else {
                    Toast.show({
                      type: ALERT_TYPE.WARNING,
                      title: "Warning",
                      textBody: response.message,
                    });
                  }
                } catch (error) {
                  console.log(error);
                } finally {
                  setLoading(false);
                }
              }
            }}
            >
            {loading ? (
              <ActivityIndicator size={"large"} color={"cyan"} />
            ) : (
              <Text className="text-white font-bold text-base">
                Create Account
              </Text>
            )}
          </Pressable>
        </View>
      </View>
      <View className="absolute bottom-5 w-full">
        <View className="justify-center items-center">
          <Text className="text-xs font-bold text-gray-500">
            © 2025 {process.env.EXPO_PUBLIC_APP_OWNER}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
