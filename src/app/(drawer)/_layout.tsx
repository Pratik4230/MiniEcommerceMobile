import { Ionicons } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";
import React from "react";
import { useCSSVariable } from "uniwind";
import { CustomDrawerContent } from "../../components/CustomDrawerContent";

const DrawerLayout = () => {
  const cardColor = useCSSVariable("--color-card") as string;

  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: cardColor,
          width: 300,
        },
        drawerType: "slide",
        overlayColor: "rgba(0,0,0,0.5)",
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          drawerLabel: "Main",
          headerShown: false,
        }}
      />
      <Drawer.Screen
        name="wishlist"
        options={{
          drawerLabel: "Wishlist",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="heart-outline" size={size} color={color} />
          ),
          headerShown: false,
        }}
      />
    </Drawer>
  );
};

export default DrawerLayout;
