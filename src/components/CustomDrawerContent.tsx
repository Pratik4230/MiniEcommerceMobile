import { Ionicons } from "@expo/vector-icons";
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
} from "@react-navigation/drawer";
import React from "react";
import { Pressable, View as RNView, Text } from "react-native";
import { withUniwind } from "uniwind";
import { useAuthStore } from "../store/useAuthStore";

const View = withUniwind(RNView);

export const CustomDrawerContent = (props: DrawerContentComponentProps) => {
  const logout = useAuthStore((state) => state.logout);

  return (
    <View className="flex-1 bg-background">
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{ paddingTop: 10 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="px-6 py-8 bg-card border-b border-border mb-6">
          <View className="h-20 w-20 bg-primary rounded-3xl items-center justify-center mb-4 shadow-lg shadow-blue-500/30">
            <Ionicons name="person" size={40} color="white" />
          </View>
          <Text className="text-2xl font-black text-foreground tracking-tighter">
            Pratik Jadhav
          </Text>
          <Text className="text-sm text-muted-foreground font-medium">
            Premium Member
          </Text>
        </View>

        <View className="px-3">
          <Pressable
            onPress={() => props.navigation.navigate("wishlist")}
            className="flex-row items-center px-4 py-4 rounded-2xl active:bg-muted mb-2"
          >
            <View className="h-10 w-10 rounded-xl bg-pink-500/10 items-center justify-center mr-4 border border-pink-500/20">
              <Ionicons name="heart-outline" size={20} color="#ec4899" />
            </View>
            <Text className="font-bold text-sm tracking-tight text-foreground">
              Wishlist
            </Text>
          </Pressable>

          <Pressable
            onPress={() => logout()}
            className="flex-row items-center px-4 py-4 rounded-2xl active:bg-red-500/10"
          >
            <View className="h-10 w-10 rounded-xl bg-red-500/10 items-center justify-center mr-4 border border-red-500/20">
              <Ionicons name="log-out-outline" size={20} color="#ef4444" />
            </View>
            <Text className="font-bold text-sm tracking-tight text-red-500">
              Logout
            </Text>
          </Pressable>
        </View>
      </DrawerContentScrollView>

      <View className="p-6 border-t border-border">
        <View className="p-5 bg-muted/30 rounded-3xl border border-dashed border-border flex-row items-center justify-between">
          <View>
            <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-[1.5px] mb-1">
              Mobo App
            </Text>
            <Text className="text-foreground font-black text-xs">
              Version 1.2.8
            </Text>
          </View>
          <View className="h-8 w-8 bg-card rounded-lg items-center justify-center border border-border">
            <Ionicons name="sparkles" size={14} color="var(--color-primary)" />
          </View>
        </View>
      </View>
    </View>
  );
};
