import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Pressable, View as RNView, Text } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useCSSVariable, withUniwind } from "uniwind";

const View = withUniwind(RNView);

const OrderSuccess = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const foreground = useCSSVariable("--color-foreground") as string;
  const mutedForeground = useCSSVariable("--color-muted-foreground") as string;
  const bgColor = useCSSVariable("--color-background") as string;

  const checkScale = useSharedValue(0);
  const contentOpacity = useSharedValue(0);
  const contentTranslateY = useSharedValue(30);

  useEffect(() => {
    checkScale.value = withSpring(1, {
      damping: 10,
      stiffness: 100,
    });

    contentOpacity.value = withDelay(300, withTiming(1, { duration: 600 }));
    contentTranslateY.value = withDelay(
      300,
      withSpring(0, { damping: 15, stiffness: 100 })
    );
  }, []);

  const checkAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
  }));

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
    transform: [{ translateY: contentTranslateY.value }],
  }));

  return (
    <View
      style={{ backgroundColor: bgColor }}
      className="flex-1 items-center justify-center px-8"
    >
      <Animated.View style={checkAnimatedStyle}>
        <View className="h-32 w-32 rounded-full bg-green-500/20 items-center justify-center mb-8 border-4 border-green-500/40">
          <View className="h-24 w-24 rounded-full bg-green-500 items-center justify-center">
            <Ionicons name="checkmark" size={64} color="white" />
          </View>
        </View>
      </Animated.View>

      <Animated.View style={contentAnimatedStyle} className="items-center">
        <Text className="text-3xl font-black text-foreground text-center mb-3 tracking-tight">
          Order Placed!
        </Text>
        <Text className="text-base text-muted-foreground text-center mb-8 leading-6">
          Your order has been placed successfully. We will send you a
          confirmation email shortly.
        </Text>

        <View className="bg-card rounded-3xl p-6 border border-border w-full mb-6">
          <View className="flex-row items-center mb-4">
            <View className="h-12 w-12 rounded-xl bg-blue-500/10 items-center justify-center mr-4 border border-blue-500/20">
              <Ionicons name="cube" size={24} color="#2563eb" />
            </View>
            <View className="flex-1">
              <Text className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">
                Order Number
              </Text>
              <Text className="text-lg font-black text-foreground">
                #MBO-{Math.floor(100000 + Math.random() * 900000)}
              </Text>
            </View>
          </View>

          <View className="border-t border-border pt-4">
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-sm text-muted-foreground">
                Estimated Delivery
              </Text>
              <Text className="text-sm font-bold text-foreground">
                3-5 Business Days
              </Text>
            </View>
            <View className="flex-row items-center justify-between">
              <Text className="text-sm text-muted-foreground">Status</Text>
              <View className="flex-row items-center gap-2">
                <View className="h-2 w-2 rounded-full bg-green-500" />
                <Text className="text-sm font-bold text-green-500">
                  Processing
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View className="w-full gap-3">
          <Pressable
            onPress={() => router.push("/(drawer)/(tabs)")}
            className="h-14 rounded-2xl bg-primary items-center justify-center active:opacity-90 shadow-lg shadow-blue-500/30"
          >
            <View className="flex-row items-center px-6 gap-2">
              <Ionicons name="home" size={20} color="white" />
              <Text className="text-primary-foreground font-black text-base tracking-tight">
                Continue Shopping
              </Text>
            </View>
          </Pressable>

          <Pressable
            onPress={() => router.back()}
            className="h-12 rounded-2xl bg-muted items-center justify-center active:opacity-70"
          >
            <Text className="text-foreground font-bold">
              View Order Details
            </Text>
          </Pressable>
        </View>
      </Animated.View>
    </View>
  );
};

export default OrderSuccess;
