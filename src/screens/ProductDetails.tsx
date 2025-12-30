import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import * as Haptics from "expo-haptics";
import * as Linking from "expo-linking";
import { Image as ExpoImage } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect } from "react";
import {
  ActivityIndicator,
  Pressable,
  View as RNView,
  ScrollView,
  Text,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useCSSVariable, withUniwind } from "uniwind";
import { useCartStore } from "../store/useCartStore";
import { useWishlistStore } from "../store/useWishlistStore";
import api from "../utils/api";

const View = withUniwind(RNView);
const Image = withUniwind(ExpoImage);

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

const ProductDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const foreground = useCSSVariable("--color-foreground") as string;
  const bgColor = useCSSVariable("--color-background") as string;
  const cardColor = useCSSVariable("--color-card") as string;

  const addToCart = useCartStore((state) => state.addItem);
  const wishlistItems = useWishlistStore((state) => state.items);
  const toggleWishlist = useWishlistStore((state) => state.toggleItem);

  const heartScale = useSharedValue(1);

  const {
    data: product,
    isLoading,
    isError,
  } = useQuery<Product>({
    queryKey: ["product", id],
    queryFn: async () => {
      const response = await api.get(`/products/${id}`);
      return response.data;
    },
    enabled: !!id,
  });

  const inWishlist = product
    ? wishlistItems.some((item) => item.id === product.id)
    : false;

  useEffect(() => {
    if (inWishlist) {
      heartScale.value = 1;
    }
  }, [inWishlist]);

  const heartAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  const handleAddToCart = () => {
    if (!product) return;

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      category: product.category,
    });

    Toast.show({
      type: "success",
      text1: "Added to Cart",
      text2: `${product.title} has been added to your cart`,
    });
  };

  const handleToggleWishlist = () => {
    if (!product) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    heartScale.value = withSequence(
      withSpring(1.3, { damping: 2, stiffness: 100 }),
      withSpring(1, { damping: 2, stiffness: 100 })
    );

    toggleWishlist(product);

    Toast.show({
      type: inWishlist ? "info" : "success",
      text1: inWishlist ? "Removed from Wishlist" : "Added to Wishlist",
      text2: inWishlist
        ? `${product.title} removed from wishlist`
        : `${product.title} added to wishlist`,
    });
  };

  const handleShareToWhatsApp = () => {
    if (!product) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    const message = `🛍️ Check out this product on Mobo!\n\n${product.title}\nOnly ₹${product.price}\n\nGreat deal!`;

    const url = `whatsapp://send?text=${encodeURIComponent(message)}`;

    Linking.openURL(url).catch(() => {
      Toast.show({
        type: "error",
        text1: "WhatsApp not installed",
        text2: "Please install WhatsApp to share",
      });
    });
  };

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color="#2563eb" />
        <Text className="mt-4 text-muted-foreground font-medium tracking-tight">
          Loading product details...
        </Text>
      </View>
    );
  }

  if (isError || !product) {
    return (
      <View className="flex-1 items-center justify-center bg-background px-8">
        <Ionicons name="alert-circle-outline" size={64} color="#ef4444" />
        <Text className="mt-4 text-xl font-bold text-foreground text-center tracking-tight">
          Product not found
        </Text>
        <Text className="mt-2 text-muted-foreground text-center mb-6 leading-5">
          We couldn&apos;t find this product. It may have been removed.
        </Text>
        <Pressable
          onPress={() => router.back()}
          className="bg-primary px-8 py-3 rounded-full shadow-lg"
        >
          <Text className="text-primary-foreground font-bold">Go Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <View
        style={{
          paddingTop: insets.top,
          backgroundColor: bgColor,
          zIndex: 10,
        }}
        className="px-5 py-4 border-b border-border"
      >
        <View className="flex-row items-center justify-between">
          <Pressable
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.push("/(drawer)/(tabs)");
              }
            }}
            className="h-11 w-11 rounded-2xl bg-card items-center justify-center border border-border shadow-sm"
          >
            <Ionicons name="arrow-back" size={24} color={foreground} />
          </Pressable>
          <Text className="text-lg font-black text-foreground tracking-tight">
            Product Details
          </Text>
          <View className="flex-row gap-2">
            <Pressable
              onPress={handleShareToWhatsApp}
              className="h-11 w-11 rounded-2xl bg-card items-center justify-center border border-border shadow-sm"
            >
              <Ionicons name="share-social" size={22} color={foreground} />
            </Pressable>
            <Pressable
              onPress={handleToggleWishlist}
              className="h-11 w-11 rounded-2xl bg-card items-center justify-center border border-border shadow-sm"
            >
              <Animated.View style={heartAnimatedStyle}>
                <Ionicons
                  name={inWishlist ? "heart" : "heart-outline"}
                  size={22}
                  color={inWishlist ? "#ef4444" : foreground}
                />
              </Animated.View>
            </Pressable>
          </View>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        <View className="bg-card m-5 rounded-3xl p-6 border border-border shadow-lg">
          <View className="mb-4 self-start bg-muted/50 px-3 py-1 rounded-full border border-border/40">
            <Text className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
              {product.category}
            </Text>
          </View>
          <View className="aspect-square rounded-2xl overflow-hidden bg-muted mb-6">
            <Image
              source={{ uri: product.image }}
              contentFit="contain"
              transition={300}
              className="w-full h-full"
            />
          </View>

          <View className="flex-row items-center gap-2 mb-4">
            <View className="flex-row items-center gap-1 bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/20">
              <Ionicons name="star" size={16} color="#f59e0b" />
              <Text className="text-base font-black text-foreground">
                {product.rating.rate}
              </Text>
            </View>
            <Text className="text-sm text-muted-foreground font-medium">
              ({product.rating.count} reviews)
            </Text>
          </View>

          <Text className="text-2xl font-black text-foreground tracking-tight mb-2">
            {product.title}
          </Text>

          <Text className="text-3xl font-black text-primary mb-6">
            ₹{product.price.toFixed(2)}
          </Text>

          <View className="border-t border-border pt-6">
            <Text className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">
              Description
            </Text>
            <Text className="text-base text-foreground leading-6 font-medium">
              {product.description}
            </Text>
          </View>
        </View>

        <View className="px-5 gap-3">
          <View className="bg-card rounded-3xl p-5 border border-border flex-row items-center shadow-sm">
            <View className="h-12 w-12 rounded-xl bg-blue-500/10 items-center justify-center mr-4 border border-blue-500/20">
              <Ionicons name="shield-checkmark" size={24} color="#2563eb" />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-bold text-foreground">
                Secure Payment
              </Text>
              <Text className="text-xs text-muted-foreground">
                100% secure transactions
              </Text>
            </View>
          </View>

          <View className="bg-card rounded-3xl p-5 border border-border flex-row items-center shadow-sm">
            <View className="h-12 w-12 rounded-xl bg-green-500/10 items-center justify-center mr-4 border border-green-500/20">
              <Ionicons name="car-sport" size={24} color="#22c55e" />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-bold text-foreground">
                Free Delivery
              </Text>
              <Text className="text-xs text-muted-foreground">
                On orders above ₹999
              </Text>
            </View>
          </View>

          <View className="bg-card rounded-3xl p-5 border border-border flex-row items-center shadow-sm">
            <View className="h-12 w-12 rounded-xl bg-purple-500/10 items-center justify-center mr-4 border border-purple-500/20">
              <Ionicons name="return-up-back" size={24} color="#a855f7" />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-bold text-foreground">
                Easy Returns
              </Text>
              <Text className="text-xs text-muted-foreground">
                7 days return policy
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View
        style={{
          paddingBottom: insets.bottom + 16,
          backgroundColor: cardColor,
        }}
        className="absolute bottom-0 left-0 right-0 px-5 pt-4 border-t border-border shadow-2xl"
      >
        <View className="flex-row gap-3">
          <Pressable
            onPress={handleToggleWishlist}
            className="h-14 w-14 rounded-2xl bg-muted border border-border items-center justify-center active:opacity-70"
          >
            <Animated.View style={heartAnimatedStyle}>
              <Ionicons
                name={inWishlist ? "heart" : "heart-outline"}
                size={24}
                color={inWishlist ? "#ef4444" : foreground}
              />
            </Animated.View>
          </Pressable>
          <Pressable
            onPress={handleAddToCart}
            className="flex-1 h-14 rounded-2xl bg-primary items-center justify-center active:opacity-90 shadow-lg shadow-blue-500/30"
          >
            <View className="flex-row items-center gap-2">
              <Ionicons name="cart" size={20} color="white" />
              <Text className="text-primary-foreground font-black text-base tracking-tight">
                Add to Cart
              </Text>
            </View>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default ProductDetails;
