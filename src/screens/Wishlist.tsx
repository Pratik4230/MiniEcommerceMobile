import { Ionicons } from "@expo/vector-icons";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import { Image as ExpoImage } from "expo-image";
import { useNavigation, useRouter } from "expo-router";
import React from "react";
import { FlatList, Pressable, View as RNView, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useCSSVariable, withUniwind } from "uniwind";
import { useCartStore } from "../store/useCartStore";
import { useWishlistStore, WishlistItem } from "../store/useWishlistStore";

const View = withUniwind(RNView);
const Image = withUniwind(ExpoImage);

const Wishlist = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const router = useRouter();

  const foreground = useCSSVariable("--color-foreground") as string;
  const mutedForeground = useCSSVariable("--color-muted-foreground") as string;
  const bgColor = useCSSVariable("--color-background") as string;

  const items = useWishlistStore((state) => state.items);
  const toggleItem = useWishlistStore((state) => state.toggleItem);
  const addToCart = useCartStore((state) => state.addItem);

  const handleRemoveFromWishlist = (item: WishlistItem) => {
    toggleItem(item);
    Toast.show({
      type: "info",
      text1: "Removed from Wishlist",
      text2: `${item.title} has been removed`,
    });
  };

  const handleMoveToCart = (item: WishlistItem) => {
    addToCart({
      id: item.id,
      title: item.title,
      price: item.price,
      image: item.image,
      category: item.category,
    });
    toggleItem(item);
    Toast.show({
      type: "success",
      text1: "Moved to Cart",
      text2: `${item.title} added to cart`,
    });
  };

  const renderWishlistItem = ({ item }: { item: WishlistItem }) => (
    <View className="bg-card mx-5 mb-4 rounded-3xl p-4 border border-border shadow-sm">
      <Pressable
        onPress={() => router.push(`/product/${item.id}`)}
        className="flex-row gap-4 active:opacity-70"
      >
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
      </Pressable>

      <View className="flex-row gap-3 mt-4 pt-4 border-t border-border">
        <Pressable
          onPress={() => handleMoveToCart(item)}
          className="flex-1 h-11 rounded-2xl bg-primary items-center justify-center active:opacity-90"
        >
          <View className="flex-row items-center gap-2">
            <Ionicons name="cart" size={18} color="white" />
            <Text className="text-primary-foreground font-bold">
              Move to Cart
            </Text>
          </View>
        </Pressable>

        <Pressable
          onPress={() => handleRemoveFromWishlist(item)}
          className="h-11 w-11 rounded-2xl bg-red-500/10 items-center justify-center border border-red-500/20 active:opacity-70"
        >
          <Ionicons name="trash-outline" size={20} color="#ef4444" />
        </Pressable>
      </View>
    </View>
  );

  if (items.length === 0) {
    return (
      <View className="flex-1 bg-background">
        <View
          style={{
            paddingTop: insets.top,
            backgroundColor: bgColor,
          }}
          className="px-5 py-4 border-b border-border"
        >
          <View className="flex-row items-center gap-4">
            <Pressable
              onPress={() => navigation.openDrawer()}
              className="h-11 w-11 rounded-2xl bg-card items-center justify-center border border-border shadow-sm"
            >
              <Ionicons name="menu-outline" size={24} color={foreground} />
            </Pressable>
            <View>
              <Text className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                Your
              </Text>
              <Text className="text-2xl font-black text-foreground tracking-tighter">
                Wishlist
              </Text>
            </View>
          </View>
        </View>

        <View className="flex-1 items-center justify-center px-8">
          <View className="h-32 w-32 rounded-full bg-muted/50 items-center justify-center mb-6">
            <Ionicons name="heart-outline" size={64} color={mutedForeground} />
          </View>
          <Text className="text-2xl font-black text-foreground text-center mb-2">
            Your wishlist is empty
          </Text>
          <Text className="text-muted-foreground text-center leading-5">
            Add products you love to your wishlist
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <View
        style={{
          paddingTop: insets.top,
          backgroundColor: bgColor,
        }}
        className="px-5 py-4 border-b border-border"
      >
        <View className="flex-row items-center gap-4">
          <Pressable
            onPress={() => navigation.openDrawer()}
            className="h-11 w-11 rounded-2xl bg-card items-center justify-center border border-border shadow-sm"
          >
            <Ionicons name="menu-outline" size={24} color={foreground} />
          </Pressable>
          <View>
            <Text className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
              Your
            </Text>
            <Text className="text-2xl font-black text-foreground tracking-tighter">
              Wishlist
            </Text>
          </View>
        </View>
      </View>

      <FlatList
        data={items}
        renderItem={renderWishlistItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{
          paddingTop: 20,
          paddingBottom: 20,
        }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Wishlist;
