import { StatusBar } from "expo-status-bar";
import {
  View,
  KeyboardAvoidingView,
  Platform,
  Image,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";
import { ALERT_TYPE, Toast } from "react-native-alert-notification";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../theme/ThemeProvider";
import { FloatingLabelInput } from "react-native-floating-label-input";
import { useState } from "react";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useUserRegistration } from "../components/UserContext";
import { validateFirstName } from "../util/Validation";
import "../../global.css";

type SignUpProps = NativeStackNavigationProp<RootStack, "SignUpScreen">;

export default function SignUpScreen() {
  const navigation = useNavigation<SignUpProps>();
  const { applied } = useTheme();
  const logo =
    applied === "dark"
      ? require("../../assets/logo_dark_2.png")
      : require("../../assets/logo_light_2.png");

  const { userData, setUserData } = useUserRegistration();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  return (
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "android" ? 100 : 100}
        className="flex-1 items-center dark:bg-slate-950"
      >
        <SafeAreaView className="justify-center items-center p-5">
          <StatusBar hidden={true} />
          <Image source={logo} className="h-40 w-36" />
          <View className="w-full justify-start items-start">
            <Text className="font-bold text-slate-500 dark:text-slate-100">
              Create your account and start the conversation TODAY
            </Text>
          </View>
          <View className="self-stretch">
            <View className="w-full my-3 text-white">
              <FloatingLabelInput
                label={"Enter your first name"}
                value={userData.firstName}
                customLabelStyles={{colorFocused: "white"}}
                animationDuration={70}
                inputStyles={style.textInputColor}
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
            className="bg-green-600 h-14 justify-center items-center rounded-full"
            onPress={() => {
              let validFirstName = validateFirstName(userData.firstName);
              let validLastName = validateFirstName(userData.lastName);
              if(validFirstName){
                Toast.show({
                  type: ALERT_TYPE.WARNING,
                  title: "Warning",
                  textBody: validFirstName
                });
              }else if(validLastName){
                Toast.show({
                  type: ALERT_TYPE.WARNING,
                  title: "Warning",
                  textBody: validLastName
                });
              }else{
                navigation.navigate("ContactScreen");
              }
            }}
          >
            <Text className="text-slate-100 dark:text-slate-100 font-bold text-2xl">
              Next
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
  );
}

const style = StyleSheet.create({
   textInputColor:{
      color: "white",
   }
});