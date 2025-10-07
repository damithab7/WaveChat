import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CallsScreen from "./CallsScreen";

const Stack = createNativeStackNavigator();

export default function CallsScreens(){
   return(
      <Stack.Navigator>
         <Stack.Screen name="CallsScreen" component={CallsScreen}/>
      </Stack.Navigator>
   );
}