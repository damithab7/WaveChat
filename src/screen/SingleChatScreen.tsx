import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "../../App";
import {
  useIsFocused,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import { useContext, useEffect, useLayoutEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useSingleChat } from "../socket/UseSingleChat";
import { Chat } from "../socket/chat";
import { formatChatTime } from "../util/DateFormatter";
import { useSendChat } from "../socket/UseSendChat";
import { useTheme } from "../theme/ThemeProvider";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBehavior } from "../components/KeyboardBehaviour";
import { useWebSocketPing } from "../socket/UseWebSocketPing";
import { useWebSocket } from "../socket/WebSocketProvider";
import { AuthContext } from "../components/AuthProvider";

type SingleChatScreenProps = NativeStackScreenProps<
  RootStack,
  "SingleChatScreen"
>;
export default function SingleChatScreen({
  route,
  navigation,
}: SingleChatScreenProps) {
  const { chatId, friendName, lastSeenTime, profileImage } = route.params;
  const singleChat = useSingleChat(chatId); // chatId == friendId
  const messages = singleChat.messages;
  const friend = singleChat.friend;
  const sendMessages = useSendChat();
  const [input, setInput] = useState("");
  const { socket, sendMessage } = useWebSocket();

  const { applied } = useTheme();
  const textColor = applied === "dark" ? "#fff" : "#000";
  const bgColor = applied === "dark" ? "#000" : "#fff";
  const isFocused = useIsFocused();

  // useEffect(() => {
  //   if (isFocused) {
  //     sendMessage({
  //       type: "mark_as_read",
  //       fromUserId: Number(auth?.userId),
  //       toUserId: chatId,
  //     });
  //   } else {
  //     console.log('Screen is not focused');
  //   }
  // }, [isFocused]);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "",
      headerLeft: () => (
        <View className="flex-row items-center gap-2 pb-2 bg-white dark:bg-black">
          <TouchableOpacity
            className="justify-center items-center"
            onPress={() => {
              navigation.navigate("HomeScreen");
            }}
          >
            <Ionicons name="arrow-back-sharp" size={24} color={textColor} />
          </TouchableOpacity>
          <TouchableOpacity className="h-14 w-14 rounded-full border-1 border-gray-300 justify-center items-center">
            <Image
              source={{ uri: profileImage }}
              className="h-14 w-14 rounded-full"
            />
          </TouchableOpacity>
          <View className="space-y-2 ">
            <Text className="font-bold text-2xl text-black dark:text-white">
              {friend ? friend.firstName + " " + friend.lastName : friendName}
            </Text>
            <Text className="text-xs font-bold text-gray-500 dark:text-gray-300">
              {friend?.status === "ONLINE"
                ? "Online"
                : `Last seen ${formatChatTime(friend?.updatedAt ?? "")}`}
            </Text>
          </View>
        </View>
      ),
      headerRight: () => (
        <TouchableOpacity>
          <Ionicons name="ellipsis-vertical" size={24} color="black" />
        </TouchableOpacity>
      ),
      headerStyle: {
        backgroundColor: bgColor,
      },
    });
  }, [navigation, friend]);

  const renderItem = ({ item }: { item: Chat }) => {
    const isMe = item.from.id !== chatId;
    return (
      <View
        className={`my-1 px-3 py-2 max-w-[75%] ${
          isMe
            ? `self-end bg-cyan-900 rounded-tl-xl rounded-bl-xl rounded-br-xl`
            : `rounded-tr-xl rounded-bl-xl rounded-br-xl self-start bg-gray-700`
        }`}
      >
        <Text className={`text-white text-base`}>{item.message}</Text>
        <View className="flex-row justify-end items-center mt-1">
          <Text className={`text-white italic text-xs me-2`}>
            {formatChatTime(item.createdAt)}
          </Text>
          {isMe && (
            <Ionicons
              name={
                item.status === "READ"
                  ? "checkmark-done-sharp"
                  : item.status === "DELIVERED"
                    ? "checkmark-done-sharp"
                    : "checkmark"
              }
              size={20}
              color={item.status === "READ" ? "#0284c7" : "#9ca3af"}
            />
          )}
        </View>
      </View>
    );
  };

  const handleSendChat = () => {
    if (!input.trim()) {
      return;
    }
    sendMessages(chatId, input);

    setInput("");
  };

  const behaviour = useBehavior();

  return (
    <SafeAreaView
      className="flex-1 bg-white dark:bg-black dark:border-t-hairline dark:border-t-gray-400"
      edges={["right", "bottom", "left"]}
    >
      <StatusBar hidden={false} translucent={false} />
      <KeyboardAvoidingView
        className="flex-1"
        behavior={behaviour}
        keyboardVerticalOffset={105}
      >
        <FlatList
          data={messages} //Chat[]
          renderItem={renderItem}
          className="px-3 flex-1"
          inverted
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={{ paddingBottom: 60 }}
        />
        <View className="flex-row items-end p-3 bg-white dark:bg-black dark:border-t-hairline dark:border-t-gray-600 mt-2">
          <TextInput
            value={input}
            onChangeText={(text) => setInput(text)}
            multiline
            placeholder="Message..."
            className="flex-1 min-h-12 h-auto px-5 py-2 placeholder:color-gray-400 dark:text-white bg-gray-200 dark:bg-gray-600 rounded-3xl text-base me-3"
          />
          <TouchableOpacity
            className="bg-cyan-600 w-12 h-12 items-center justify-center rounded-full"
            onPress={handleSendChat}
          >
            <Ionicons name="send-sharp" size={22} color="white" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
