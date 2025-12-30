import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SystemUI from "expo-system-ui";
import { useEffect } from "react";
import "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import "../global.css";
import { useAuthStore } from "../store/useAuthStore";

const queryClient = new QueryClient();

export default function RootLayout() {
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    SystemUI.setBackgroundColorAsync("#000000");
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <KeyboardProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Protected guard={!!token}>
              <Stack.Screen name="(drawer)" />
              <Stack.Screen
                name="product/[id]"
                options={{
                  headerShown: false,
                  presentation: "modal",
                  animation: "slide_from_bottom",
                }}
              />
              <Stack.Screen
                name="checkout"
                options={{
                  presentation: "modal",
                  animation: "slide_from_bottom",
                }}
              />
              <Stack.Screen
                name="add-address"
                options={{
                  presentation: "formSheet",
                  animation: "fade_from_bottom",
                }}
              />
              <Stack.Screen
                name="select-payment"
                options={{
                  presentation: "modal",
                  animation: "simple_push",
                }}
              />
              <Stack.Screen
                name="order-success"
                options={{
                  presentation: "modal",
                  gestureEnabled: false,
                }}
              />
            </Stack.Protected>
            <Stack.Protected guard={!token}>
              <Stack.Screen name="index" />
            </Stack.Protected>
          </Stack>
          <Toast />
          <StatusBar hidden />
        </KeyboardProvider>
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}
