// App.js (PROJECT ROOT)
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";

import LoginScreen from "./src/screens/LoginScreen";
import HomeScreen from "./src/screens/HomeScreen";
import ARHistoryScreen from "./src/screens/ARHistoryScreen";
import ARWallPaintScreen from "./src/screens/ARWallPaintScreen";
import ApplyColorForRoomScreen from "./src/screens/ApplyColorForRoomScreen";
import ResetPasswordScreen from "./src/screens/ResetPasswordScreen";
import RoomDesignIdeasScreen from "./src/screens/RoomDesignIdeasScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import IdeaDetailsScreen from "./src/screens/IdeaDetailsScreen";
import HistoryDetailsScreen from "./src/screens/HistoryDetailsScreen";
import AuthLoadingScreen from "./src/screens/AuthLoadingScreen";
import SignUpScreen from "./src/screens/SignUpScreen";
import SavedPalettesScreen from "./src/screens/SavedPalettesScreen";
import RecommendationsScreen from "./src/screens/RecommendationsScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import ARModelViewScreen from "./src/screens/ARModelViewScreen";


// ✅ REAL AR screen (Viro)
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="AuthLoading"
          screenOptions={{ headerShown: false }}
        >
          <Stack.Screen name="AuthLoading" component={AuthLoadingScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="SignUp" component={SignUpScreen} />
          <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />

          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="RoomDesignIdeas" component={RoomDesignIdeasScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
          <Stack.Screen name="IdeaDetails" component={IdeaDetailsScreen} />
          <Stack.Screen name="HistoryDetails" component={HistoryDetailsScreen} />
          <Stack.Screen name="Recommendations" component={RecommendationsScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="ARModelView" component={ARModelViewScreen} />

          <Stack.Screen name="ARHistory" component={ARHistoryScreen} />
          <Stack.Screen name="ApplyColorForRoom" component={ApplyColorForRoomScreen} />

          {/* Old camera-based screen (not real AR planes) */}
          <Stack.Screen name="ARWallPaint" component={ARWallPaintScreen} />

          <Stack.Screen name="SavedPalettes" component={SavedPalettesScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
