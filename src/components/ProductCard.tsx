import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Image as ExpoImage } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, Text, View } from "react-native";
import Toast from "react-native-toast-message";
import { withUniwind } from "uniwind";
import { useCartStore } from "../store/useCartStore";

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

const ProductCard = ({ product }: { product: Product }) => {
  const router = useRouter();
  const addToCart = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: any) => {
    e.stopPropagation();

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
      text2: `${product.title} added to cart`,
    });
  };

  return (
    <Pressable
      onPress={() => router.push(`/product/${product.id}`)}
      className="flex-1 m-2 bg-card rounded-3xl overflow-hidden border border-border shadow-sm"
    >
      <View className="p-3">
        <View className="mb-2 self-start bg-muted/50 px-2 py-0.5 rounded-full border border-border/40">
          <Text className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            {product.category}
          </Text>
        </View>
        <View className="relative aspect-square rounded-2xl overflow-hidden bg-muted">
          <Image
            source={{ uri: product.image }}
            contentFit="contain"
            transition={300}
            className="w-full h-full"
          />
        </View>

        <View className="mt-3 gap-1">
          <Text
            numberOfLines={2}
            className="text-sm font-semibold text-foreground h-10"
          >
            {product.title}
          </Text>

          <View className="flex-row items-center gap-1">
            <Ionicons name="star" size={12} color="#f59e0b" />
            <Text className="text-xs font-bold text-foreground">
              {product.rating.rate}
            </Text>
            <Text className="text-xs text-muted-foreground">
              ({product.rating.count})
            </Text>
          </View>

          <View className="flex-row items-center justify-between mt-1">
            <Text className="text-lg font-black text-primary">
              ₹{product.price.toFixed(2)}
            </Text>
            <Pressable
              onPress={handleAddToCart}
              className="h-8 w-8 rounded-full bg-primary items-center justify-center active:opacity-80"
            >
              <Ionicons name="add" size={20} color="white" />
            </Pressable>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default ProductCard;
