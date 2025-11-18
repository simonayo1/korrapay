import { createStackNavigator } from "@react-navigation/stack";
import WelcomeScreen from "../screens/WelcomeScreen";
import CreateWalletScreen from "../screens/CreateWalletScreen";
import LoginScreen from "../screens/LoginScreen";
import { TabNavigator } from "./TabNavigator";

const Stack = createStackNavigator();

export default function MainStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
      }}
    >
      <Stack.Screen name="welcome" component={WelcomeScreen} />
      <Stack.Screen name="createwallet" component={CreateWalletScreen} />
      <Stack.Screen name="login" component={LoginScreen} />
      <Stack.Screen name="dashboard" component={TabNavigator} />
    </Stack.Navigator>
  );
}
