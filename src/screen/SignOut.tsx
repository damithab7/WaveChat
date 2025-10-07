import { useContext, useLayoutEffect } from "react";
import { Button, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AuthContext } from "../components/AuthProvider";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../theme/ThemeProvider";
import { Ionicons } from "@expo/vector-icons";

type SignOutProp = NativeStackNavigationProp<RootStack, "SignOutScreen">;

export default function SignOutScreen() {
  const auth = useContext(AuthContext);

  const navigation = useNavigation<SignOutProp>();

  const { applied } = useTheme();
  const bgColor = applied == "dark" ? "#000" : "#fff";
  const textColor = applied == "dark" ? "#fff" : "#000";

  useLayoutEffect(() => {
    navigation.setOptions({});
  }, [navigation]);

  return (
    <SafeAreaView
      className="flex-1 bg-white dark:bg-black dark:border-t-hairline items-center dark:border-t-gray-300"
      edges={["left", "right", "bottom"]}
    >
      <View className="flex-1 px-3 justify-center pb-20">
        <View className="flex-row items-center justify-center">
          <Ionicons color={textColor} name="log-out" size={150} />
        </View>
        <View className="flex-row mb-5">
          <Text className="text-lg font-medium">
            Oh noo! You're leaving... Are you sure?
          </Text>
        </View>

        <View className="flex-row mt-2 justify-center">
          <Pressable
            className="bg-red-600 rounded-3xl h-12 w-40 justify-center items-center"
            onPress={() => {
              if (auth) auth.signOut();
            }}
          >
            <Text className="text-white text-base font-medium">
              Yes, Log me out
            </Text>
          </Pressable>
        </View>
        <View className="flex-row mt-2 justify-center">
          <Pressable
            className="bg-cyan-600 rounded-3xl h-12 w-40 justify-center items-center"
            onPress={() => {
              navigation.goBack();
            }}
          >
            <Text className="text-white text-base font-medium">
              No, send me back
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
