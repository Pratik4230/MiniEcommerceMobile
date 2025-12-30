import { Ionicons } from "@expo/vector-icons";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import { useQuery } from "@tanstack/react-query";
import { useNavigation } from "expo-router";
import React, { useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  RefreshControl,
  View as RNView,
  Text,
  TextInput,
} from "react-native";
import Animated, {
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useCSSVariable, withUniwind } from "uniwind";
import ProductCard from "../components/ProductCard";
import { ThemeSwitcher } from "../components/ThemeSwitcher";
import { tabTranslateY } from "../store/uiShared";
import api from "../utils/api";

const View = withUniwind(RNView);
const AnimatedView = Animated.createAnimatedComponent(View);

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

const Home = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [isThemeModalVisible, setIsThemeModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categoriesRef = useRef<FlatList>(null);

  const headerTranslateY = useSharedValue(0);
  const prevScrollY = useSharedValue(0);

  const foreground = useCSSVariable("--color-foreground") as string;
  const mutedForeground = useCSSVariable("--color-muted-foreground") as string;
  const cardColor = useCSSVariable("--color-card") as string;
  const bgColor = useCSSVariable("--color-background") as string;

  const { data, isLoading, isError, refetch, isRefetching } = useQuery<
    Product[]
  >({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await api.get("/products");
      return response.data;
    },
  });

  const categories = [
    "All",
    "men's clothing",
    "women's clothing",
    "jewelery",
    "electronics",
  ];

  const filteredProducts = useMemo(() => {
    if (!data) return [];
    return data.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [data, searchQuery, selectedCategory]);

  const handleCategoryPress = (category: string, index: number) => {
    setSelectedCategory(category);
    categoriesRef.current?.scrollToIndex({
      index,
      animated: true,
      viewPosition: 0.5,
    });
  };

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      const currentY = event.contentOffset.y;
      const deltaY = currentY - prevScrollY.value;

      if (currentY <= 0) {
        headerTranslateY.value = withTiming(0);
        tabTranslateY.value = withTiming(0);
      } else if (deltaY > 10 && currentY > 100) {
        headerTranslateY.value = withTiming(-280);
        tabTranslateY.value = withTiming(100);
      } else if (deltaY < -10) {
        headerTranslateY.value = withTiming(0);
        tabTranslateY.value = withTiming(0);
      }

      prevScrollY.value = currentY;
    },
  });

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: headerTranslateY.value }],
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    paddingTop: insets.top,
    zIndex: 10,
    backgroundColor: bgColor,
  }));

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color="#2563eb" />
        <Text className="mt-4 text-muted-foreground font-medium tracking-tight">
          Loading products...
        </Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View className="flex-1 items-center justify-center bg-background px-8">
        <Ionicons name="alert-circle-outline" size={64} color="#ef4444" />
        <Text className="mt-4 text-xl font-bold text-foreground text-center tracking-tight">
          Oops! Something went wrong
        </Text>
        <Text className="mt-2 text-muted-foreground text-center mb-6 leading-5">
          We couldn&apos;t fetch the products. Please check your connection.
        </Text>
        <Pressable
          onPress={() => refetch()}
          className="bg-primary px-8 py-3 rounded-full shadow-lg"
        >
          <Text className="text-primary-foreground font-bold">Try Again</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <AnimatedView style={headerAnimatedStyle}>
        <View className="px-5 pt-4">
          <View className="flex-row justify-between items-center mb-6">
            <View className="flex-row items-center gap-4">
              <Pressable
                onPress={() => navigation.openDrawer()}
                className="h-11 w-11 rounded-2xl bg-card items-center justify-center border border-border shadow-sm"
              >
                <Ionicons name="menu-outline" size={24} color={foreground} />
              </Pressable>
              <View>
                <Text className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                  Mobo Store
                </Text>
                <Text className="text-2xl font-black text-foreground tracking-tighter">
                  Welcome Pratik
                </Text>
              </View>
            </View>
            <View className="flex-row gap-3">
              <Pressable className="h-11 w-11 rounded-2xl bg-card items-center justify-center border border-border shadow-sm">
                <Ionicons
                  name="notifications-outline"
                  size={22}
                  color={mutedForeground}
                />
              </Pressable>
              <Pressable
                onPress={() => setIsThemeModalVisible(true)}
                className="h-11 w-11 rounded-2xl bg-foreground items-center justify-center shadow-md"
              >
                <Ionicons
                  name="color-palette-outline"
                  size={22}
                  color={cardColor}
                />
              </Pressable>
            </View>
          </View>

          <View className="flex-row items-center bg-card px-4 h-14 rounded-2xl border border-border mb-4 shadow-sm">
            <Ionicons name="search-outline" size={20} color={mutedForeground} />
            <TextInput
              placeholder="Search products..."
              placeholderTextColor={mutedForeground}
              className="flex-1 ml-3 text-foreground font-medium"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <Pressable onPress={() => setSearchQuery("")}>
                <Ionicons
                  name="close-circle"
                  size={18}
                  color={mutedForeground}
                />
              </Pressable>
            )}
          </View>

          <FlatList
            ref={categoriesRef}
            data={categories}
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mb-4 grow-0"
            contentContainerStyle={{ gap: 10 }}
            renderItem={({ item, index }) => (
              <Pressable
                onPress={() => handleCategoryPress(item, index)}
                className={`px-6 py-3 rounded-2xl border ${
                  selectedCategory === item
                    ? "bg-primary border-primary shadow-lg shadow-blue-500/20"
                    : "bg-card border-border"
                }`}
              >
                <Text
                  className={`font-bold tracking-tight capitalize ${
                    selectedCategory === item
                      ? "text-primary-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {item.replace("'s clothing", "")}
                </Text>
              </Pressable>
            )}
          />
        </View>
      </AnimatedView>

      <Animated.FlatList
        data={filteredProducts}
        numColumns={2}
        renderItem={({ item }) => <ProductCard product={item} />}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{
          paddingHorizontal: 10,
          paddingBottom: 80,
          paddingTop: 280 + insets.top,
        }}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center mt-20">
            <Ionicons name="search" size={48} color={mutedForeground} />
            <Text className="text-muted-foreground text-lg mt-4 text-center">
              No products found matches your search
            </Text>
          </View>
        }
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            tintColor="#2563eb"
          />
        }
      />

      <Modal
        visible={isThemeModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsThemeModalVisible(false)}
      >
        <Pressable
          className="flex-1 bg-black/50 items-center justify-center"
          onPress={() => setIsThemeModalVisible(false)}
        >
          <View className="bg-card p-6 rounded-3xl w-4/5 border border-border">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-xl font-bold text-foreground">
                Appearance
              </Text>
              <Pressable onPress={() => setIsThemeModalVisible(false)}>
                <Ionicons name="close" size={24} color={mutedForeground} />
              </Pressable>
            </View>
            <ThemeSwitcher />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

export default Home;
