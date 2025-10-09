import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
  FlatList,
  Image,
  Modal,
  Platform,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLayoutEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useChatList } from "../socket/UseChatList";
import { formatChatTime } from "../util/DateFormatter";
import { Chat } from "../socket/chat";
import { StatusBar } from "expo-status-bar";
import { useTheme } from "../theme/ThemeProvider";
import { useWebSocketPing } from "../socket/UseWebSocketPing";

type HomeScreenProps = NativeStackNavigationProp<RootStack, "HomeScreen">;

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenProps>();
  const [search, setSearch] = useState("");
  const chatList = useChatList();
  const [isModalVisible, setModalVisible] = useState(false);
  // useWebSocketPing(30000);
  const { applied } = useTheme();
  const textColor = applied === "dark" ? "#00B8DB" : "#00B8DB";
  const bgColor = applied === "dark" ? "#fff" : "#fff";
  const logo =
    applied === "dark"
      ? require("../../assets/logo_dark_2.png")
      : require("../../assets/logo_light_2.png");

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "",
      header: () => (
        <View
          className={`h-32 pt-14 bg-white dark:bg-black justify-center items-center flex-row shadow-2xl elevation-2xl${
            Platform.OS === "ios" ? `py-5` : `py`
          }`}
        >
          <View className="flex-1 items-start ms-3">
            <Image source={logo} style={{ height: 40, width: 80 }} />
            {/* <Text className="font-bold text-black dark:text-white text-2xl">
              WaveChat
            </Text> */}
          </View>
          <View className="me-3">
            <View className="flex-row space-x-4">
              <TouchableOpacity className="me-5">
                <Ionicons name="camera" size={23} color={textColor} />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setModalVisible(true)}>
                <Ionicons
                  name="ellipsis-vertical"
                  size={23}
                  color={textColor}
                />
              </TouchableOpacity>
              <Modal
                animationType="fade"
                visible={isModalVisible}
                transparent={true}
                onRequestClose={() => setModalVisible(false)}
              >
                <Pressable
                  className="flex-1 bg-transparent"
                  onPress={() => {
                    setModalVisible(false); // modal close when press outside
                  }}
                >
                  <Pressable
                    className="bg-transparent"
                    onPress={(e) => {
                      e.stopPropagation(); // prevent modal close inside of the modal
                    }}
                  >
                    {/* root modal view */}
                    <View className="justify-end items-end p-5">
                      {/* content view */}

                      <View
                        className="bg-white dark:bg-black rounded-md w-48 mt-10 left-2 border-hairline border-white"
                        style={{
                          shadowColor: "#000",
                          shadowOffset: { width: 0, height: 2 },
                          shadowOpacity: 0.25,
                          shadowRadius: 3.84,
                          elevation: 5,
                        }}
                      >
                        <TouchableOpacity
                          className="h-12 mt-4 justify-center items-start border-b-hairline border-b-gray-300 dark:border-b-gray-400 flex-row me-2"
                          onPress={() => {
                            navigation.navigate("SettingsScreen");
                            setModalVisible(false);
                          }}
                        >
                          <Ionicons
                            name="settings"
                            className="mt-1 pe-2"
                            size={18}
                            color={textColor}
                          />
                          <Text className="font-medium text-lg text-black dark:text-white">
                            Settings
                          </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          className="h-12 mt-4 justify-center flex-row items-start border-b-hairline border-b-gray-300 dark:border-b-gray-400 me-2"
                          onPress={() => {
                            setModalVisible(false);
                            navigation.navigate("NewChatScreen");
                          }}
                        >
                          <Ionicons
                            name="chatbubble"
                            className="mt-1 pe-2"
                            size={18}
                            color={textColor}
                          />
                          <Text className="font-medium text-lg text-black dark:text-white">
                            New Chat
                          </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          className="h-12 mt-4 justify-center flex-row items-start border-b-hairline border-b-gray-300 dark:border-b-gray-400 me-2"
                          onPress={() => {
                            navigation.navigate("SignOutScreen");
                            setModalVisible(false);
                          }}
                        >
                          <Ionicons
                            name="log-out"
                            className="mt-1 pe-2"
                            size={18}
                            color={textColor}
                          />
                          <Text className="font-medium text-lg text-black dark:text-white">
                            Log out
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </Pressable>
                </Pressable>
              </Modal>
            </View>
          </View>
        </View>
      ),
    });
  }, [navigation, isModalVisible]);

  const filterdChats = [...chatList]
    .filter((chat) => {
      return (
        chat.friendName.toLowerCase().includes(search.toLowerCase()) ||
        chat.lastMessage.toLowerCase().includes(search.toLowerCase())
      );
    })
    .sort(
      (a, b) =>
        new Date(b.lastTimeStamp).getTime() -
        new Date(a.lastTimeStamp).getTime()
    );

  const renderItem = ({ item }: { item: Chat }) => (
    <TouchableOpacity
      className="flex-row items-center py-2 px-3 bg-white dark:bg-black my-0.5"
      onPress={() => {
        navigation.navigate("SingleChatScreen", {
          chatId: item.friendId,
          friendName: item.friendName,
          lastSeenTime: formatChatTime(item.lastTimeStamp),
          profileImage: item.profileImage
            ? item.profileImage
            : `https://ui-avatars.com/api/?name=${item.friendName.replace(
                " ",
                "+"
              )}&background=random`,
        });
      }}
    >
      <TouchableOpacity className="h-14 w-14 rounded-full border-1 border-gray-300 justify-center items-center">
        {item.profileImage ? (
          <Image
            source={{ uri: item.profileImage }}
            className="h-14 w-14 rounded-full"
          />
        ) : (
          <Image
            source={{
              uri: `https://ui-avatars.com/api/?name=${item.friendName.replace(
                " ",
                "+"
              )}&background=random`,
            }}
            className="h-14 w-14 rounded-full"
          />
        )}
      </TouchableOpacity>
      <View className="flex-1 ms-3">
        <View className="flex-row justify-between">
          <Text
            className="font-medium text-xl text-gray-600 dark:text-white"
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {item.friendName}
          </Text>
          <Text className="font-medium text-xs text-gray-500 dark:text-gray-400">
            {formatChatTime(item.lastTimeStamp)}
          </Text>
        </View>
        <View className="flex-row justify-between items-center">
          <Ionicons
            name={
              item.status === "READ"
                ? "checkmark-done-sharp"
                : item.status === "DELIVERED"
                  ? "checkmark-done-sharp"
                  : "checkmark"
            }
            size={16}
            color={item.status === "READ" ? "#0284c7" : "#9ca3af"}
          />
          <Text
            className="text-gray-500 flex-1 ms-1 text-base dark:text-gray-300"
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {item.lastMessage}
          </Text>
          {item.unreadCount > 0 && (
            <View className="bg-cyan-500 rounded-full px-2 py-1 ms-2">
              <Text className="text-slate-50 text-xs font-bold">
                {item.unreadCount}
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      className="flex-1 bg-white dark:bg-black"
      edges={["right", "bottom", "left"]}
    >
      <StatusBar hidden={false} />
      <View className="items-center flex-row mx-3 border-gray-300 border-y-hairline border-x-hairline rounded-2xl px-3 h-14 mt-3 mb-2">
        <Ionicons name="search" size={20} color={"gray"} />
        <TextInput
          className="flex-1 text-lg ps-2 placeholder:color-gray-400 dark:text-white"
          placeholder="Search"
          value={search}
          onChangeText={(text) => setSearch(text)}
        />
      </View>
      <View className="mt-2 mb-1 px-4">
        <Text className="text-black font-semibold dark:text-gray-300 text-base">
          All your chats
        </Text>
      </View>
      <View className="mt-0">
        <FlatList
          data={filterdChats}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 80 }}
        />
      </View>
      <View className="absolute bg-cyan-600 bottom-7 right-10 h-14 w-14 rounded-2xl items-center justify-center shadow-lg">
        <TouchableOpacity
          className="h-10 w-10 rounded-3xl justify-center items-center"
          onPress={() => navigation.navigate("NewChatScreen")}
        >
          <Ionicons name="chatbox-ellipses" size={26} color={bgColor} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
