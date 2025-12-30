import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, View as RNView, ScrollView, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useCSSVariable, withUniwind } from "uniwind";
import { useAddressStore } from "../store/useAddressStore";
import { useCartStore } from "../store/useCartStore";
import { usePaymentStore } from "../store/usePaymentStore";

const View = withUniwind(RNView);

const Checkout = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const foreground = useCSSVariable("--color-foreground") as string;
  const mutedForeground = useCSSVariable("--color-muted-foreground") as string;
  const cardColor = useCSSVariable("--color-card") as string;

  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const getTotalItems = useCartStore((state) => state.getTotalItems);
  const clearCart = useCartStore((state) => state.clearCart);

  const defaultAddress = useAddressStore((state) => state.getDefaultAddress());
  const selectedPayment = usePaymentStore((state) => state.selectedMethod);

  const handlePlaceOrder = () => {
    if (!defaultAddress) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);

      Toast.show({
        type: "error",
        text1: "Address Required",
        text2: "Please add a delivery address",
      });
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    router.push("/order-success");
    setTimeout(() => {
      clearCart();
    }, 300);
  };

  return (
    <View className="flex-1 bg-background">
      <View
        style={{
          paddingTop: insets.top,
          backgroundColor: cardColor,
        }}
        className="px-5 py-4 border-b border-border"
      >
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-4">
            <Pressable
              onPress={() => router.back()}
              className="h-11 w-11 rounded-2xl bg-muted items-center justify-center active:opacity-70"
            >
              <Ionicons name="close" size={24} color={foreground} />
            </Pressable>
            <View>
              <Text className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                Review & Pay
              </Text>
              <Text className="text-2xl font-black text-foreground tracking-tighter">
                Checkout
              </Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}
      >
        <View className="p-5 gap-5">
          <Pressable
            onPress={() => router.push("/add-address")}
            className="bg-card rounded-3xl p-5 border border-border shadow-sm active:opacity-70"
          >
            <View className="flex-row items-center gap-3 mb-4">
              <View className="h-12 w-12 rounded-xl bg-blue-500/10 items-center justify-center border border-blue-500/20">
                <Ionicons name="location" size={24} color="#2563eb" />
              </View>
              <View className="flex-1">
                <Text className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">
                  Delivery Address
                </Text>
                {defaultAddress ? (
                  <View>
                    <Text className="text-base font-bold text-foreground">
                      {defaultAddress.fullName}
                    </Text>
                    <Text className="text-sm text-muted-foreground mt-1">
                      {defaultAddress.addressLine1}, {defaultAddress.city}
                    </Text>
                  </View>
                ) : (
                  <Text className="text-base font-bold text-foreground">
                    Add delivery address
                  </Text>
                )}
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={mutedForeground}
              />
            </View>
          </Pressable>

          <Pressable
            onPress={() => router.push("/select-payment")}
            className="bg-card rounded-3xl p-5 border border-border shadow-sm active:opacity-70"
          >
            <View className="flex-row items-center gap-3 mb-4">
              <View className="h-12 w-12 rounded-xl bg-green-500/10 items-center justify-center border border-green-500/20">
                <Ionicons name="card" size={24} color="#22c55e" />
              </View>
              <View className="flex-1">
                <Text className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">
                  Payment Method
                </Text>
                <Text className="text-base font-bold text-foreground">
                  {selectedPayment
                    ? selectedPayment.label
                    : "Select payment method"}
                </Text>
                {selectedPayment?.details && (
                  <Text className="text-sm text-muted-foreground mt-1">
                    {selectedPayment.details}
                  </Text>
                )}
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={mutedForeground}
              />
            </View>
          </Pressable>

          <View className="bg-card rounded-3xl p-5 border border-border shadow-sm">
            <Text className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">
              Order Summary
            </Text>

            <View className="gap-3">
              <View className="flex-row justify-between items-center">
                <Text className="text-muted-foreground font-medium">
                  Items ({getTotalItems()})
                </Text>
                <Text className="text-foreground font-bold">
                  ₹{getTotalPrice().toFixed(2)}
                </Text>
              </View>

              <View className="flex-row justify-between items-center">
                <Text className="text-muted-foreground font-medium">
                  Delivery Fee
                </Text>
                <Text className="text-green-500 font-bold">FREE</Text>
              </View>

              <View className="flex-row justify-between items-center">
                <Text className="text-muted-foreground font-medium">Tax</Text>
                <Text className="text-foreground font-bold">₹0.00</Text>
              </View>

              <View className="border-t border-border my-2" />

              <View className="flex-row justify-between items-center">
                <Text className="text-foreground font-black text-xl">
                  Total Amount
                </Text>
                <Text className="text-primary font-black text-2xl">
                  ₹{getTotalPrice().toFixed(2)}
                </Text>
              </View>
            </View>
          </View>

          <View className="bg-muted/30 rounded-2xl p-4 border border-border/40">
            <View className="flex-row gap-3">
              <Ionicons
                name="information-circle"
                size={20}
                color={mutedForeground}
              />
              <Text className="flex-1 text-sm text-muted-foreground leading-5">
                By placing this order, you agree to our Terms of Service and
                Privacy Policy.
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
        <Pressable
          onPress={handlePlaceOrder}
          className="h-14 rounded-2xl bg-primary items-center justify-center active:opacity-90 shadow-lg shadow-blue-500/30 mb-3"
        >
          <View className="flex-row items-center gap-2">
            <Ionicons name="checkmark-circle" size={20} color="white" />
            <Text className="text-primary-foreground font-black text-base tracking-tight">
              Place Order - ₹{getTotalPrice().toFixed(2)}
            </Text>
          </View>
        </Pressable>

        <Pressable
          onPress={() => router.back()}
          className="h-12 rounded-2xl bg-muted items-center justify-center active:opacity-70"
        >
          <Text className="text-foreground font-bold">Continue Shopping</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default Checkout;
