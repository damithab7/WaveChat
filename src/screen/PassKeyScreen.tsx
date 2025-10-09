import { StatusBar } from "expo-status-bar";
import {
  View,
  KeyboardAvoidingView,
  Platform,
  Image,
  Text,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { ALERT_TYPE, Toast } from "react-native-alert-notification";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../theme/ThemeProvider";
import { FloatingLabelInput } from "react-native-floating-label-input";
import { useContext, useState } from "react";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useUserRegistration } from "../components/UserContext";
import {
  validateFirstName,
  validateLastName,
  validatePassKey,
} from "../util/Validation";
import "../../global.css";
import { createNewAccount } from "../api/UserService";
import { AuthContext } from "../components/AuthProvider";

type SignUpProps = NativeStackNavigationProp<RootStack, "PassKeyScreen">;

export default function PassKeyScreen() {
  const [loading, setLoading] = useState<boolean>(false);

  const navigation = useNavigation<SignUpProps>();
  const { applied } = useTheme();
  const logo =
    applied === "dark"
      ? require("../../assets/logo_dark_2.png")
      : require("../../assets/logo_light_2.png");

  const { userData, setUserData } = useUserRegistration();

  const [firstName, setFirstName] = useState("");

  const auth = useContext(AuthContext);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "android" ? 100 : 100}
      className="flex-1 items-center bg-white"
    >
      <SafeAreaView className="justify-center items-center p-5">
        <StatusBar hidden={true} />
        <Image
          source={require("../../assets/logo_light_2.png")}
          style={{ height: 120, width: 200 }}
        />
        <View className="w-full justify-center items-center">
          <Text className="font-bold text-xl text-black">Profile info</Text>
          <Text className="font-bold text-base text-gray-900">
            Enter your details
          </Text>
        </View>
        <View className="w-screen"></View>
        <View className="self-stretch px-5">
          <View className="w-full my-3 text-white">
            <FloatingLabelInput
              label={"Enter your first name"}
              value={userData.firstName}
              animationDuration={70}
              onChangeText={(text) => {
                setUserData((previous) => ({
                  ...previous,
                  firstName: text,
                }));
              }}
            />
          </View>
          <View className="w-full my-3">
            <FloatingLabelInput
              label={"Enter your last name"}
              value={userData.lastName}
              animationDuration={70}
              onChangeText={(text) => {
                setUserData((previous) => ({
                  ...previous,
                  lastName: text,
                }));
              }}
            />
          </View>
        </View>
      </SafeAreaView>
      <View className="absolute bottom-5 w-full p-5">
        <Pressable
          disabled={loading ? true : false}
          className="justify-center items-center bg-cyan-700 w-full h-12 rounded-full"
          onPress={async () => {
            const validPin = validatePassKey("");
            if (validPin) {
              Toast.show({
                type: ALERT_TYPE.WARNING,
                title: "Warning",
                textBody: validPin,
              });
            } else {
              try {
                setLoading(true);
                const response = await createNewAccount(userData);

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
            <ActivityIndicator size={"large"} color={"white"} />
          ) : (
            <Text className="text-white font-bold text-base">
              Create Account
            </Text>
          )}
        </Pressable>
      </View>
      <View className="absolute bottom-5 w-full">
        <View className="justify-center items-center">
          <Text className="text-xs font-bold text-gray-500">
            © 2025 {process.env.EXPO_PUBLIC_APP_OWNER}
          </Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const style = StyleSheet.create({
  textInputColor: {
    color: "white",
  },
});
