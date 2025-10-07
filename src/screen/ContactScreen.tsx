import { StatusBar } from "expo-status-bar";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useState } from "react";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";

import CountryPicker, {
  Country,
  CountryCode,
} from "react-native-country-picker-modal";
import { useUserRegistration } from "../components/UserContext";
import { ALERT_TYPE, Toast } from "react-native-alert-notification";
import { validateCountryCode, validatePhoneNo } from "../util/Validation";

type ContactProps = NativeStackNavigationProp<RootStack, "ContactScreen">;

export default function ContactScreen() {
  const navigation = useNavigation<ContactProps>();

  const [countryCode, setCountryCode] = useState<CountryCode>("LK"); //default country code "LK" .. type > CountryCode
  const [country, setCountry] = useState<Country | null>(null);
  const [show, setShow] = useState<boolean>(false);

  const { userData, setUserData } = useUserRegistration();
  const [callingCode, setCallingCode] = useState("+94");
  const [phoneNo, setPhoneNo] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-white items-center">
      <StatusBar hidden={true} />
      <KeyboardAvoidingView
        behavior={"padding"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
        className="flex-1"
      >
        <View className="p-10 items-center">
          <View className="mb-5">
            <Text className="text-black font-bold text-xl">
              Enter your phone number
            </Text>
            <Text className="text-gray-900 mt-2">
              Make sure you enter a correct number and can recieve SMS and
              calls.
            </Text>
          </View>
          <View className="mt-5 w-full">
            <View className="border-b-hairline border-b-gray-600 items-center flex-row h-14 my-3 justify-between">
              <CountryPicker
                countryCode={countryCode}
                withFilter
                withFlag
                withCountryNameButton
                visible={show}
                onClose={() => {
                  setShow(false);
                }}
                onSelect={(c) => {
                  setCountryCode(c.cca2);
                  setCountry(c);
                  setShow(false);
                  setUserData((previous) => ({
                    ...previous,
                    countryCode: "+" + String(c.callingCode),
                  }));
                }}
              />

              <AntDesign
                name="down-circle"
                size={18}
                color="black"
                style={{ marginTop: 5, color: "gray" }}
              />
            </View>

            <View className="mt-2 flex flex-row justify-center">
              <TextInput
                inputMode="tel"
                className="h-14 text-lg border-b-hairline border-b-gray-600 w-[18%]"
                placeholder="+94"
                editable={false}
                value={country ? `+${country.callingCode}` : callingCode}
                onChangeText={(text) => {
                  setCallingCode(text);
                }}
              />
              <TextInput
                inputMode="tel"
                className="h-14 text-lg border-b-hairline border-b-gray-600 w-[80%] ms-3 ps-3"
                placeholder="Phone number"
                value={phoneNo}
                onChangeText={(text) => {
                  setPhoneNo(text);
                }}
              />
            </View>
          </View>
          <View className="w-full px-10 mt-6">
            <Pressable
              className="justify-center items-center bg-cyan-700 w-full h-12 rounded-full"
              onPress={() => {
                const validCountryCode = validateCountryCode(callingCode);
                const validPhoneNo = validatePhoneNo(phoneNo);

                if (validCountryCode) {
                  Toast.show({
                    type: ALERT_TYPE.WARNING,
                    title: "Warning",
                    textBody: validCountryCode,
                  });
                } else if (validPhoneNo) {
                  Toast.show({
                    type: ALERT_TYPE.WARNING,
                    title: "Warning",
                    textBody: validPhoneNo,
                  });
                } else {
                  setUserData((previous) => ({
                    ...previous,
                    countryCode: country
                      ? `+${country.callingCode}`
                      : callingCode,
                    contactNo: phoneNo,
                  }));
                  navigation.replace("SignUpScreen");
                }
              }}
            >
              <Text className="text-base font-medium text-white">Next</Text>
            </Pressable>
          </View>
        </View>
        <View className="absolute bottom-5 w-full">
          <View className="justify-center items-center">
            <Text className="text-xs font-bold text-gray-500">
              © 2025{" "}{process.env.EXPO_PUBLIC_APP_OWNER}
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
