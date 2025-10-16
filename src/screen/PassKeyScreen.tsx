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
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from "react-native-confirmation-code-field";
import { useBehavior } from "../components/KeyboardBehaviour";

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

  const CELL_COUNT = 4;
  const [value, setValue] = useState("");
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });

  const auth = useContext(AuthContext);

  const behaviour = useBehavior();

  return (
    <SafeAreaView className="flex-1 pt-5 px-5 bg-white">
      <StatusBar hidden={false} />
      <KeyboardAvoidingView
        className="flex-1 items-center"
        behavior={Platform.OS === "ios" ? "height" : "padding"}
        keyboardVerticalOffset={Platform.OS === "android" ? 100 : 100}
      >
        <Image
          source={require("../../assets/logo_light_2.png")}
          style={{ height: 120, width: 200 }}
        />
        <View className="w-full justify-center items-center">
          <Text className="font-bold text-xl text-black">Security</Text>
          <Text className="font-bold text-base text-gray-900">
            Enter your passkey
          </Text>
        </View>
        <View className="self-stretch px-5">
          <View className="w-full my-3 text-white">
            <CodeField
              ref={ref}
              {...props}
              value={value}
              onChangeText={setValue}
              cellCount={CELL_COUNT}
              rootStyle={style.codeFieldRoot}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              renderCell={({ index, symbol, isFocused }) => (
                <View
                  // Make sure that you pass onLayout={getCellOnLayoutHandler(index)} prop to root component of "Cell"
                  onLayout={getCellOnLayoutHandler(index)}
                  key={index}
                  style={[style.cellRoot, isFocused && style.focusCell]}
                >
                  <Text style={style.cellText}>
                    {symbol || (isFocused ? <Cursor /> : null)}
                  </Text>
                </View>
              )}
            />
          </View>
          <View className="w-full justify-center items-center">
            <Text className="font-bold text-base text-gray-900">
              (Note - if this is your first time, remember your passkey or
              notedown it somewhere. without the passkey you can't login)
            </Text>
          </View>
        </View>
        <View className="flex-1 absolute bottom-7 w-full px-5">
          <Pressable
            disabled={loading ? true : false}
            className="justify-center items-center bg-cyan-700 w-full h-12 rounded-full flex-1"
            onPress={async () => {
              const validPin = validatePassKey(value);
              if (validPin) {
                Toast.show({
                  type: ALERT_TYPE.WARNING,
                  title: "Warning",
                  textBody: validPin,
                });
              } else {
                setUserData((previous) => ({
                  ...previous,
                  passKey: value,
                }));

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
        <View className="absolute bottom-1 w-full flex-1">
          <View className="justify-center items-center">
            <Text className="text-xs font-bold text-gray-500">
              © 2025 {process.env.EXPO_PUBLIC_APP_OWNER}
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  textInputColor: {
    color: "white",
  },
  codeFieldRoot: {
    marginTop: 20,
    width: 280,
    marginLeft: "auto",
    marginRight: "auto",
  },
  cellRoot: {
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
  },
  cellText: {
    color: "#000",
    fontSize: 36,
    textAlign: "center",
  },
  focusCell: {
    borderBottomColor: "#007AFF",
    borderBottomWidth: 2,
  },
});