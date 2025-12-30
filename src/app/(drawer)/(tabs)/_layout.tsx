import { Ionicons } from "@expo/vector-icons";
import { BottomTabBar, BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Tabs } from "expo-router";
import React from "react";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import { useCSSVariable } from "uniwind";
import { tabTranslateY } from "../../../store/uiShared";
import { useCartStore } from "../../../store/useCartStore";

const AnimatedTabBar = (props: BottomTabBarProps) => {
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: tabTranslateY.value }],
  }));

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
        },
        animatedStyle,
      ]}
    >
      <BottomTabBar {...props} />
    </Animated.View>
  );
};

const TabsLayout = () => {
  const primary = useCSSVariable("--color-primary") as string;
  const mutedForeground = useCSSVariable("--color-muted-foreground") as string;
  const card = useCSSVariable("--color-card") as string;
  const border = useCSSVariable("--color-border") as string;

  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <Tabs
      tabBar={(props) => <AnimatedTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: primary,
        tabBarInactiveTintColor: mutedForeground,
        tabBarStyle: {
          backgroundColor: card,
          borderTopColor: border,
          height: 60,
          elevation: 0,
          borderTopWidth: 1,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => {
            return <Ionicons name="home" size={size} color={color} />;
          },
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",

          tabBarBadge: totalItems > 0 ? totalItems : undefined,
          tabBarIcon: ({ color, size }) => {
            return <Ionicons name="cart" size={size} color={color} />;
          },
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
