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
import {
  ALERT_TYPE,
  Toast,
} from "react-native-alert-notification";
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
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 100}
      >
        <View className="p-5 items-center">
          <View>
            <Image
              source={require("../../assets/logo_light_2.png")}
              className="h-40 w-36"
            />
          </View>
          <View>
            <Text className="text-slate-600 font-bold">
              We use your contacts to help you find friends who are already on
              the app. Your contacts stay private.
            </Text>
          </View>
          <View className="mt-5 w-full">
            <View className="border-b-2 border-b-green-600 justify-center items-center flex-row h-14 my-3">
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
                name="caret-down"
                size={18}
                color="black"
                style={{ marginTop: 5 }}
              />
            </View>

            <View className="mt-2 flex flex-row justify-center">
              <TextInput
                inputMode="tel"
                className="h-16 font-bold text-lg border-y-2 border-y-green-600 w-[18%]"
                placeholder="+94"
                editable={false}
                value={country ? `+${country.callingCode}` : callingCode}
                onChangeText={(text) => {
                  setCallingCode(text);
                }}
              />
              <TextInput
                inputMode="tel"
                className="h-16 font-bold text-lg border-y-2 border-y-green-600 w-[80%] ms-2 ps-2"
                placeholder="77 #### ###"
                value={phoneNo}
                onChangeText={(text) => {
                  setPhoneNo(text);
                }}
              />
            </View>
            <View className="mt-12 w-full">
              <Pressable
                className="justify-center items-center bg-green-600 w-full h-14 rounded-full"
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
                    navigation.replace("AvatarScreen");
                  }
                }}
              >
                <Text className="text-2xl font-bold text-slate-50">Next</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
