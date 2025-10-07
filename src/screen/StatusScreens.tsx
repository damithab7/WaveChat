import { createNativeStackNavigator } from "@react-navigation/native-stack";
import StatusScreen from "./StatusScreen";

const Stack = createNativeStackNavigator();

export default function StatusScreens(){
   return(
      <Stack.Navigator>
         <Stack.Screen name="StatusScreen" component={StatusScreen}/>
      </Stack.Navigator>
   );
}