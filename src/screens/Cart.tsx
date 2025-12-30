import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Image as ExpoImage } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList, Pressable, View as RNView, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useCSSVariable, withUniwind } from "uniwind";
import { CartItem, useCartStore } from "../store/useCartStore";

const View = withUniwind(RNView);
const Image = withUniwind(ExpoImage);

const Cart = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const foreground = useCSSVariable("--color-foreground") as string;
  const mutedForeground = useCSSVariable("--color-muted-foreground") as string;
  const cardColor = useCSSVariable("--color-card") as string;

  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const handleRemoveItem = (item: CartItem) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);

    removeItem(item.id);
    Toast.show({
      type: "info",
      text1: "Removed from Cart",
      text2: `${item.title} has been removed`,
    });
  };

  const renderCartItem = ({ item }: { item: CartItem }) => (
    <View className="bg-card mx-5 mb-4 rounded-3xl p-4 border border-border shadow-sm">
      <View className="flex-row gap-4">
        <View className="w-24 h-24 rounded-2xl bg-muted overflow-hidden">
          <Image
            source={{ uri: item.image }}
            contentFit="contain"
            className="w-full h-full"
          />
        </View>

        <View className="flex-1">
          <Text
            numberOfLines={2}
            className="text-base font-bold text-foreground mb-1"
          >
            {item.title}
          </Text>
          <Text className="text-xs text-muted-foreground mb-2 capitalize">
            {item.category}
          </Text>
          <Text className="text-lg font-black text-primary">
            ₹{item.price.toFixed(2)}
          </Text>
        </View>
      </View>

      <View className="flex-row items-center justify-between mt-4 pt-4 border-t border-border">
        <View className="flex-row items-center gap-3 bg-muted rounded-full p-1">
          <Pressable
            onPress={() => updateQuantity(item.id, item.quantity - 1)}
            className="h-8 w-8 rounded-full bg-card items-center justify-center border border-border active:opacity-70"
          >
            <Ionicons name="remove" size={16} color={foreground} />
          </Pressable>
          <Text className="text-foreground font-black min-w-8 text-center">
            {item.quantity}
          </Text>
          <Pressable
            onPress={() => updateQuantity(item.id, item.quantity + 1)}
            className="h-8 w-8 rounded-full bg-card items-center justify-center border border-border active:opacity-70"
          >
            <Ionicons name="add" size={16} color={foreground} />
          </Pressable>
        </View>

        <Pressable
          onPress={() => handleRemoveItem(item)}
          className="h-10 w-10 rounded-full bg-red-500/10 items-center justify-center active:opacity-70"
        >
          <Ionicons name="trash-outline" size={20} color="#ef4444" />
        </Pressable>
      </View>
    </View>
  );

  if (items.length === 0) {
    return (
      <View className="flex-1 bg-background">
        <View className="flex-1 items-center justify-center px-8">
          <View className="h-32 w-32 rounded-full bg-muted/50 items-center justify-center mb-6">
            <Ionicons name="cart-outline" size={64} color={mutedForeground} />
          </View>
          <Text className="text-2xl font-black text-foreground text-center mb-2">
            Your cart is empty
          </Text>
          <Text className="text-muted-foreground text-center leading-5">
            Add some products to get started with your shopping
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <FlatList
        data={items}
        renderItem={renderCartItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{
          paddingTop: 30,
          paddingBottom: 120,
        }}
        showsVerticalScrollIndicator={false}
      />

      <View
        style={{
          paddingBottom: insets.bottom + 16,
          paddingTop: 16,
          backgroundColor: cardColor,
        }}
        className="absolute bottom-15 left-0 right-0 px-5 border-t border-border shadow-2xl"
      >
        <Pressable
          onPress={() => router.push("/checkout")}
          className="h-14 rounded-2xl bg-primary items-center justify-center active:opacity-90 shadow-lg shadow-blue-500/30"
        >
          <View className="flex-row items-center gap-2">
            <Ionicons name="checkmark-circle" size={20} color="white" />
            <Text className="text-primary-foreground font-black text-base tracking-tight">
              Proceed to Checkout
            </Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
};

export default Cart;
