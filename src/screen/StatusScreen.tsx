import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { useContext, useLayoutEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "../../App";
import { useTheme } from "../theme/ThemeProvider";
import { useUserProfile } from "../socket/UseUserProfile";
import * as ImagePicker from "expo-image-picker";
import ImageView from "react-native-image-viewing";
import ImageViewer from "../components/ImageViewer";
import IconButton from "../components/IconButton";
import CircleButton from "../components/CircleButton";
import Button from "../components/Button";
import { useBehavior } from "../components/KeyboardBehaviour";
import { useStatusList } from "../socket/UseStatusList";
import { Status } from "../socket/chat";
import { AuthContext } from "../components/AuthProvider";
import { removeStatus, uploadNewStatus } from "../api/UserService";
import { ALERT_TYPE, Toast } from "react-native-alert-notification";

type StatusScreenProp = NativeStackNavigationProp<RootStack, "HomeScreen">;

export default function StatusScreen() {
  const { applied } = useTheme();
  const textColor = applied === "dark" ? "#fff" : "#000";
  const bgColor = applied === "dark" ? "#000" : "#fff";
  const {
    status: allStatus,
    myStatus,
    removeMyStatus,
    fetchStatus,
  } = useStatusList();

  const [imageVisible, setImageVisible] = useState(false);
  const [statusText, setStatusText] = useState<string>("");

  const [isModalVisible, setModalVisible] = useState(false);
  const [friendImageVisible, setfriendImageVisible] = useState(false);

  const [selectedImage, setSelectedImage] = useState<string>("");

  const [finalImage, setFinalImage] = useState<string>("");
  const [friendImages, setFriendImages] = useState<string>("");

  const [showAppOptions, setShowAppOptions] = useState<boolean>(false);

  const pickImageAsync = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      setShowAppOptions(true);
    } else {
      alert("You did not select any image.");
    }
  };

  const PlaceholderImage = require("../../assets/placeholderImage.png");

  const images = [{ uri: finalImage }];
  const friendImage = [{ uri: friendImages }];
  const auth = useContext(AuthContext);

  const userProfile = useUserProfile();

  const navigation = useNavigation<StatusScreenProp>();
  useLayoutEffect(() => {
    navigation.setOptions({
      title: "",
      headerLeft: () => (
        <View className="items-center flex-row gap-x-2 bg-white dark:bg-black">
          <View className="flex-col">
            <Text className="text-2xl font-medium text-black dark:text-white">
              Status
            </Text>
          </View>
        </View>
      ),
      headerStyle: {
        backgroundColor: bgColor,
      },
    });
  }, [navigation]);

  const renderItem = ({ item }: { item: Status }) => (
    <TouchableOpacity
      className="flex-row items-center py-2 px-4 bg-gray-50 dark:bg-black my-0.5"
      onPress={() => {
        setFriendImages(`${item.path}`);
        setfriendImageVisible(true);
      }}
    >
      <View className="h-16 w-16 rounded-full justify-center items-center relative">
        <Image
          source={{
            uri: `${item.path}`,
          }}
          className="h-full w-full rounded-full"
        />
      </View>
      <View className="flex-1 ms-4">
        <Text className="font-medium text-xl text-gray-700 dark:text-white">
          {item.displayName}
        </Text>
        <Text className="text-base text-black dark:text-white">
          {item.title}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const onReset = () => {
    setShowAppOptions(false);
    setSelectedImage("");
  };
  const uploadImage = async () => {
    setModalVisible(false);
    const response = await uploadNewStatus(
      String(auth ? auth.userId : 0),
      selectedImage,
      statusText
    );

    if (response.status) {
      console.log("statusUploaded!");
      if(selectedImage){
        setFinalImage(selectedImage);
      }
      if(statusText){
        setStatusText(statusText);
      }
    } else {
      Toast.show({
        type: ALERT_TYPE.WARNING,
        title: "Warning",
        textBody: response.message,
      });
    }

    onReset();
  };
  const onSaveImageAsync = async () => {
    // we will implement this later
  };

  const behaviour = useBehavior();

  return (
    <SafeAreaView
      className="flex-1 bg-white dark:bg-black dark:border-t-hairline dark:border-t-gray-400"
      edges={["right", "left"]}
    >
      <KeyboardAvoidingView
        className="flex-1"
        behavior={behaviour}
        keyboardVerticalOffset={50}
      >
        <StatusBar hidden={false} />

        <Modal
          animationType="fade"
          visible={isModalVisible}
          transparent={true}
          onRequestClose={() => setModalVisible(false)}
        >
          <Pressable
            className="flex-1 bg-transparent items-center"
            onPress={() => {
              setModalVisible(false); // modal close when press outside
            }}
          >
            <Pressable
              onPress={(e) => {
                e.stopPropagation(); // prevent modal close inside of the modal
              }}
            >
              {/* root modal view */}
              <View className="justify-end items-center">
                {/* content view */}

                <View
                  className="bg-transparent w-full h-full"
                  style={{
                    shadowColor: bgColor,
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.25,
                    shadowRadius: 1.84,
                    elevation: 5,
                  }}
                >
                  <View className="flex-1 items-center bg-white dark:bg-black px-5 rounded-3xl">
                    <View className="items-end w-full mt-4 px-3">
                      <Pressable
                        onPress={() => {
                          setModalVisible(false);
                        }}
                      >
                        <Ionicons name="close" size={26} color={textColor} />
                      </Pressable>
                    </View>
                    <View className="mt-5 flex-1">
                      <ImageViewer
                        imgSource={PlaceholderImage}
                        selectedImage={selectedImage}
                      />
                    </View>
                    {showAppOptions ? (
                      <View className="flex-1 w-full items-center justify-center">
                        <View className="flex-row items-center">
                          <IconButton
                            icon="refresh"
                            label="Reset"
                            onPress={onReset}
                          />
                          <CircleButton
                            onPress={async () => {
                              uploadImage();
                            }}
                          />
                          <IconButton
                            icon="cancel"
                            label="Close"
                            onPress={() => {
                              onReset();
                              setModalVisible(false);
                            }}
                          />
                        </View>
                      </View>
                    ) : (
                      <View className="mt-5 items-center justify-center flex-1 w-full">
                        <View className="w-full px-6 pb-20">
                          <TextInput
                            keyboardType="default"
                            placeholder="Enter your text"
                            className=" flex-1 min-h-16 ps-4 font-normal text-base bg-white dark:color-white dark:bg-black border-hairline dark:placeholder:color-gray-300 dark:border-white rounded-xl"
                            onChangeText={(text) => {
                              setStatusText(text);
                            }}
                          />
                        </View>
                        <Button
                          theme="primary"
                          label="Select a image"
                          onPress={pickImageAsync}
                        />
                      </View>
                    )}
                  </View>
                </View>
              </View>
            </Pressable>
          </Pressable>
        </Modal>

        <ImageView
          images={friendImage}
          imageIndex={0}
          visible={friendImageVisible}
          onRequestClose={() => setfriendImageVisible(false)}
        />

        {myStatus ? (
          <ImageView
            images={images}
            imageIndex={0}
            visible={imageVisible}
            onRequestClose={() => setImageVisible(false)}
            onLongPress={() => {
              Alert.alert(
                "Are you sure?",
                "Are you sure you want to remove this status?",
                [
                  // The "Yes" button
                  {
                    text: "Yes",
                    onPress: async () => {
                      setImageVisible(false);
                      setFinalImage("");
                      setStatusText("");
                      const response = await removeStatus(String(auth?.userId));
                      if (response.status) {
                        console.log("statusRemoved");
                        removeMyStatus();
                        setFinalImage("");
                        setStatusText("");
                      }
                    },
                  },
                  // The "No" button
                  // Does nothing but dismiss the dialog when tapped
                  {
                    text: "No",
                  },
                ]
              );
            }}
          />
        ) : (
          <View></View>
        )}

        <View className="mt-2">
          <TouchableOpacity
            className="flex-row items-center py-2 px-4 bg-gray-50 dark:bg-black my-0.5"
            onPress={() => {
              if (myStatus) {
                if (!finalImage) {
                  setFinalImage(myStatus.path);
                }
                setImageVisible(true);
              } else {
                if (finalImage) {
                  setImageVisible(true);
                } else {
                  setModalVisible(true);
                }
              }
            }}
          >
            <View className="h-16 w-16 rounded-full justify-center items-center relative">
              <Image
                source={{
                  uri: myStatus?.path
                    ? myStatus.path
                    : finalImage && finalImage.trim()
                      ? finalImage
                      : userProfile?.profileImage,
                }}
                className="h-full w-full rounded-full"
              />
              {myStatus ? null : finalImage ? null : (
                <View className="absolute bottom-0 right-0 bg-cyan-500 rounded-full h-6 w-6 justify-center items-center border-2 border-white dark:border-black">
                  <Ionicons name="add" size={16} color="white" />
                </View>
              )}
            </View>
            <View className="flex-1 ms-4">
              <Text className="font-medium text-xl text-gray-700 dark:text-white">
                My Status
              </Text>
              {myStatus ? (
                <Text className="text-base text-black dark:text-white">
                  {myStatus.title}
                </Text>
              ) : statusText && statusText.trim() ? (
                <Text className="text-base text-black dark:text-white">
                  {statusText}
                </Text>
              ) : (
                <Text className="text-base text-black dark:text-white">
                  Add your status
                </Text>
              )}
            </View>
          </TouchableOpacity>

          <View className="mt-4 px-4">
            <Text className="font-semibold text-base text-black dark:text-white">
              Recent updates
            </Text>
          </View>
        </View>

        <View className="mt-2">
          <FlatList
            data={allStatus}
            renderItem={renderItem}
            keyExtractor={(_, index) => index.toString()}
          />
        </View>

        <TouchableOpacity
          className="absolute bg-cyan-600 bottom-7 right-10 h-14 w-14 rounded-2xl items-center justify-center shadow-lg"
          onPress={() => {
            setModalVisible(true);
          }}
        >
          <Ionicons name="camera" size={26} color="white" />
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
