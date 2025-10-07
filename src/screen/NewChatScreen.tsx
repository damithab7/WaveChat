import {
  FlatList,
  Image,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useLayoutEffect, useState } from "react";
import { Feather, Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { User } from "../socket/chat";
import { useUserList } from "../socket/UseUserList";
import { useTheme } from "../theme/ThemeProvider";

type NewChatScreenProp = NativeStackNavigationProp<RootStack, "NewChatScreen">;
export default function NewChatScreen() {
  const navigation = useNavigation<NewChatScreenProp>();
  const [search, setSearch] = useState("");
  const users = useUserList();

    const { applied } = useTheme();
    const textColor = applied === "dark" ? "#fff" : "#000";
    const bgColorr = applied === "dark" ? "#000" : "#fff";

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "",
      headerLeft: () => (
        <View className={`h-16 items-center flex-row gap-x-2 pb-2 bg-white dark:bg-black ${Platform.OS === "ios" ? `py-5` : `py-0`}`}>
          <TouchableOpacity
            className="justify-center items-center"
            onPress={() => {
              navigation.navigate("HomeScreen");
            }}
          >
            <Ionicons name="arrow-back-sharp" size={24} color={textColor} />
          </TouchableOpacity>
          <View className="flex-col">
            <Text className="text-lg font-bold text-black dark:text-white">Select Contact</Text>
            <Text className="text-sm font-bold text-black dark:text-white">{users.length} Contacts</Text>
          </View>
        </View>
      ),
      headerStyle:{
        backgroundColor: bgColorr,
      }
    });
  }, [navigation, users]);

  const renderItem = ({ item }: { item: User }) => (
    <TouchableOpacity
      className="justify-start items-center gap-x-3 px-3 py-2 flex-row bg-gray-50 dark:bg-black mt-1"
      onPress={() => {
        navigation.replace("SingleChatScreen", {
          chatId: item.id,
          friendName: `${item.firstName} ${item.lastName}`,
          lastSeenTime: item.updatedAt,
          profileImage: item.profileImage
            ? item.profileImage
            : `https://ui-avatars.com/api/?name=${item.firstName}+${item.lastName}&background=random`,
        });
      }}
    >
      <View>
        <TouchableOpacity className="h-14 w-14 rounded-full border-1 border-gray-300 justify-center items-center">
          {item.profileImage ? (
            <Image
              source={{ uri: item.profileImage }}
              className="h-14 w-14 rounded-full"
            />
          ) : (
            <Image
              source={{
                uri: `https://ui-avatars.com/api/?name=${item.firstName}+${item.lastName}&background=random`,
              }}
              className="h-14 w-14 rounded-full"
            />
          )}
        </TouchableOpacity>
      </View>
      <View className="flex-col gap-y-1">
        <Text className="font-bold text-xl text-black dark:text-white">
          {item.firstName} {item.lastName}
        </Text>
        <Text className="text-sm text-gray-500 dark:text-gray-400">
          {item.status === "ACTIVE"
            ? "Already in Friend List; Message Now"
            : "Hey there! I am using ChatApp"}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const filteredUsers = [...users]
    .filter((user) => {
      return (
        user.firstName.toLowerCase().includes(search.toLowerCase()) ||
        user.lastName.toLowerCase().includes(search.toLowerCase()) ||
        user.contactNo.includes(search)
      );
    })
    .sort((a, b) => a.firstName.localeCompare(b.firstName));
  return (
    <SafeAreaView
      className="flex-1 bg-white dark:bg-black dark:border-t-hairline dark:border-t-gray-400"
      edges={["right", "bottom", "left"]}
    >
      <StatusBar hidden={false}/>
      <View className="flex-1">
        <View className="items-center flex-row mx-3 px-3 border-gray-300 border-hairline rounded-full h-14 mt-3">
          <Ionicons name="search" size={20} color={"gray"} />
          <TextInput
            className="flex-1 text-lg font-normal ps-2 placeholder:color-gray-400 dark:text-white"
            placeholder="Search"
            value={search}
            onChangeText={(text) => setSearch(text)}
          />
        </View>
        <View className="px-3 my-2 border-b-hairline border-b-cyan-500 py-2">
          <TouchableOpacity
            className="justify-start gap-x-3 flex-row items-center h-14"
            onPress={() => {
              navigation.navigate("NewContactScreen");
            }}
          >
            <View className="bg-cyan-600 items-center justify-center w-11 h-11 rounded-full">
              <Feather name="user-plus" size={22} color={bgColorr} />
            </View>
            <Text className="text-lg font-semibold text-black dark:text-white">New Contact</Text>
          </TouchableOpacity>
        </View>
        <View className="mt-2">
          <FlatList
            data={filteredUsers}
            renderItem={renderItem}
            keyExtractor={(_, index) => index.toString()}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
