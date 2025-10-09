import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import ChatsScreen from "./ChatsScreen";
import StatusScreen from "./StatusScreen";
import CallsScreen from "./CallsScreen";
import { Ionicons } from "@expo/vector-icons";
import { useContext } from "react";
import { ThemeContext } from "@react-navigation/native";
import { useTheme } from "../theme/ThemeProvider";
import { StatusBar } from "expo-status-bar";
import StatusScreens from "./StatusScreens";
import CallsScreens from "./CallsScreens";

const Tabs = createBottomTabNavigator();

export default function HomeTabs() {
  const {applied} = useTheme();

  const bgColor = applied === 'dark'? '#000':'#fff';
  const textColor = applied === 'dark'? '#00B8DB': '#00B8DB';
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({color}) => {
          let iconName = "chatbubble-ellipses";
          if (route.name === "Chats") iconName = "chatbubble-ellipses";
          else if (route.name === "Status") iconName = "reload-circle-outline";
          else if (route.name === "Calls") iconName = "call";
          return <Ionicons name={iconName as any} size={24} color={color}/>;
        },
        tabBarLabelStyle:{fontSize:12,fontWeight:'500'},
        tabBarActiveTintColor: textColor,
        tabBarInactiveTintColor:"#9ca3af",
        animation: "none",
        tabBarStyle:{
          height:80,
          backgroundColor: bgColor,
          paddingTop:2,
        }
      })}
    >
      <Tabs.Screen
        name="Chats"
        component={ChatsScreen}
        options={{ headerShown: false }}
      />
      <Tabs.Screen name="Status" component={StatusScreens}  options={{headerShown: false}}/>
      <Tabs.Screen name="Calls" component={CallsScreens} options={{headerShown: false}}/>
      
    </Tabs.Navigator>
  );
}
