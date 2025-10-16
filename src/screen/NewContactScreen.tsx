import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Pressable, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "../../App";
import { DarkTheme, useNavigation } from "@react-navigation/native";
import { useLayoutEffect, useState } from "react";
import { AntDesign, Feather, Ionicons } from "@expo/vector-icons";
import { FloatingLabelInput } from "react-native-floating-label-input";
import CountryPicker, {
  Country,
  CountryCode,
  DARK_THEME,
} from "react-native-country-picker-modal";
import {
  validateCountryCode,
  validateFirstName,
  validateLastName,
  validatePhoneNo,
} from "../util/Validation";
import { ALERT_TYPE, Toast } from "react-native-alert-notification";
import { useSendNewContact } from "../socket/UseSendNewContact";
import { useTheme } from "../theme/ThemeProvider";

type NewContactScreenProp = NativeStackNavigationProp<
  RootStack,
  "NewContactScreen"
>;
export default function NewContactScreen() {
  const navigation = useNavigation<NewContactScreenProp>();

  const LIGHT_THEME = {
    primaryColor: "#ccc",
    primaryColorVariant: "#eee",
    backgroundColor: "#ffffff",
    onBackgroundTextColor: "#000000",
    fontSize: 16,
    filterPlaceholderTextColor: "#aaa",
    activeOpacity: 0.7,
  };

  const { applied } = useTheme();
  const textColor = applied === "dark" ? "#fff" : "#000";
  const bgColor = applied === "dark" ? "#000" : "#fff";
  const selectTheme = applied === "dark" ? DARK_THEME : LIGHT_THEME;
  useLayoutEffect(() => {
    navigation.setOptions({
      title: "",
      headerLeft: () => (
        <View className="items-center flex-row gap-x-2">
          <TouchableOpacity
            className="justify-center items-center"
            onPress={() => {
              navigation.goBack();
            }}
          >
            <Ionicons name="arrow-back-sharp" size={24} color={textColor} />
          </TouchableOpacity>
          <View className="flex-col">
            <Text className="text-lg font-bold text-black dark:text-white">
              New Contact
            </Text>
          </View>
        </View>
      ),
      headerStyle: {
        backgroundColor: bgColor,
      },
    });
  }, [navigation]);

  const [countryCode, setCountryCode] = useState<CountryCode>("LK"); // default country code
  const [country, setCountry] = useState<Country | null>(null);
  const [show, setShow] = useState<boolean>(false);
  const [callingCode, setCallingCode] = useState("+94");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNo, setPhoneNo] = useState("");

  const newContact = useSendNewContact();
  const sendNewContact = newContact.sendNewContact;
  const responseText = newContact.responseText;

  const sendData = () => {
    sendNewContact({
      id: 0,
      firstName: firstName,
      lastName: lastName,
      countryCode: callingCode,
      contactNo: phoneNo,
      createdAt: "",
      updatedAt: "",
      status: "",
    });
    setFirstName("");
    setLastName("");
    setCallingCode("+94");
    setPhoneNo("");
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-black dark:border-t-hairline dark:border-t-gray-600" edges={["right","bottom","left"]}>
      <View className="flex-1 px-6 py-8">
        <View className="flex-row items-center gap-x-2 h-14">
          <Feather name="user" size={24} color={textColor} />
          <View className="flex-1 h-14">
            <FloatingLabelInput
              label="First Name"
              containerStyles={{
                borderWidth: 1,
                paddingHorizontal: 10,
                backgroundColor: bgColor,
                borderColor: textColor,
                borderRadius: 8,
              }}
              inputStyles={{
                color: textColor,
              }}
              customLabelStyles={{
                colorFocused: textColor,
                fontSizeFocused: 12,
              }}
              value={firstName}
              onChangeText={(text) => setFirstName(text)}
            />
          </View>
        </View>
        <View className="flex-row items-center gap-x-2 mt-8 h-14">
          <Feather name="user" size={24} color={textColor} />
          <View className="flex-1 h-14">
            <FloatingLabelInput
              containerStyles={{
                borderWidth: 1,
                paddingHorizontal: 10,
                backgroundColor: bgColor,
                borderColor: textColor,
                borderRadius: 8,
              }}
              inputStyles={{
                color: textColor,
              }}
              customLabelStyles={{
                colorFocused: textColor,
                fontSizeFocused: 12,
              }}
              label="Last Name"
              value={lastName}
              onChangeText={(text) => setLastName(text)}
            />
          </View>
        </View>
        <View className="border-b-hairline border-b-cyan-600 justify-between items-center flex-row h-14 mt-8">
          <CountryPicker
            countryCode={countryCode}
            withFilter
            withFlag
            withCountryNameButton
            withCallingCode
            visible={show}
            onClose={() => {
              setShow(false);
            }}
            onSelect={(c) => {
              setCountryCode(c.cca2);
              setCountry(c);
              setShow(false);
            }}
            theme={selectTheme}
          />
          <AntDesign
            name="caret-down"
            size={18}
            color={textColor}
            style={{ marginTop: 5 }}
          />
        </View>
        <View className="flex-row items-center gap-x-2 mt-8 h-14">
          <Feather name="phone" size={24} color={textColor} />
          <View className="h-14 items-center justify-center px-2 w-28 max-w-28">
            <FloatingLabelInput
              containerStyles={{
                borderWidth: 1,
                paddingHorizontal: 10,
                backgroundColor: bgColor,
                borderColor: textColor,
                borderRadius: 8,
              }}
              inputStyles={{
                color: textColor,
              }}
              customLabelStyles={{
                colorFocused: textColor,
                fontSizeFocused: 12,
              }}
              label=""
              editable={false}
              value={country ? `+${country.callingCode}` : callingCode}
              onChangeText={(text) => {
                setCallingCode(text);
              }}
            />
          </View>
          <View className="flex-1 h-14">
            <FloatingLabelInput
              label="Phone"
              inputMode="tel"
              containerStyles={{
                borderWidth: 1,
                paddingHorizontal: 10,
                backgroundColor: bgColor,
                borderColor: textColor,
                borderRadius: 8,
              }}
              inputStyles={{
                color: textColor,
              }}
              customLabelStyles={{
                colorFocused: textColor,
                fontSizeFocused: 12,
              }}
              className=""
              value={phoneNo}
              onChangeText={(text) => setPhoneNo(text)}
            />
          </View>
        </View>
        <View className="mt-10">
          <Pressable
            className="bg-cyan-600 h-12 items-center justify-center rounded-3xl"
            onPress={() => {
              const firstNameValid = validateFirstName(firstName);
              const lastNameValid = validateLastName(lastName);
              const countryCodeValid = validateCountryCode(callingCode);
              const phoneNoValid = validatePhoneNo(phoneNo);

              if (firstNameValid) {
                Toast.show({
                  type: ALERT_TYPE.WARNING,
                  title: "Warning",
                  textBody: firstNameValid,
                });
              } else if (lastNameValid) {
                Toast.show({
                  type: ALERT_TYPE.WARNING,
                  title: "Warning",
                  textBody: lastNameValid,
                });
              } else if (countryCodeValid) {
                Toast.show({
                  type: ALERT_TYPE.WARNING,
                  title: "Warning",
                  textBody: countryCodeValid,
                });
              } else if (phoneNoValid) {
                Toast.show({
                  type: ALERT_TYPE.WARNING,
                  title: "Warning",
                  textBody: phoneNoValid,
                });
              } else {
                sendData();
              }
            }}
          >
            <Text className="font-semibold text-base text-slate-100">
              Save Contact
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
