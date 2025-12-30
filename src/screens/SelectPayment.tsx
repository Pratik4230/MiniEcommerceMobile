import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Keyboard,
  Pressable,
  View as RNView,
  ScrollView,
  Text,
  TextInput,
  TouchableWithoutFeedback,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useCSSVariable, withUniwind } from "uniwind";
import { PaymentMethod, usePaymentStore } from "../store/usePaymentStore";

const View = withUniwind(RNView);

const SelectPayment = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const foreground = useCSSVariable("--color-foreground") as string;
  const mutedForeground = useCSSVariable("--color-muted-foreground") as string;
  const cardColor = useCSSVariable("--color-card") as string;
  const bgColor = useCSSVariable("--color-background") as string;
  const border = useCSSVariable("--color-border") as string;

  const selectedMethod = usePaymentStore((state) => state.selectedMethod);
  const setPaymentMethod = usePaymentStore((state) => state.setPaymentMethod);
  const setUpiId = usePaymentStore((state) => state.setUpiId);

  const [customUpiId, setCustomUpiId] = useState("");

  const upiMethods: PaymentMethod[] = [
    { type: "upi_gpay", label: "Google Pay", icon: "logo-google" },
    { type: "upi_phonepe", label: "PhonePe", icon: "phone-portrait" },
    { type: "upi_paytm", label: "Paytm UPI", icon: "wallet" },
    { type: "upi_bhim", label: "BHIM UPI", icon: "shield-checkmark" },
  ];

  const cardMethods: PaymentMethod[] = [
    { type: "credit_card", label: "Credit Card", icon: "card" },
    { type: "debit_card", label: "Debit Card", icon: "card-outline" },
  ];

  const walletMethods: PaymentMethod[] = [
    { type: "paytm_wallet", label: "Paytm Wallet", icon: "wallet" },
    { type: "phonepe_wallet", label: "PhonePe Wallet", icon: "wallet-outline" },
  ];

  const handleSelectMethod = (method: PaymentMethod) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    setPaymentMethod(method);
    Toast.show({
      type: "success",
      text1: "Payment Method Selected",
      text2: `${method.label} selected`,
    });
    router.back();
  };

  const handleSaveUpiId = () => {
    if (!customUpiId || !customUpiId.includes("@")) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);

      Toast.show({
        type: "error",
        text1: "Invalid UPI ID",
        text2: "Please enter a valid UPI ID",
      });
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    const method: PaymentMethod = {
      type: "upi_id",
      label: "UPI ID",
      icon: "qr-code",
      details: customUpiId,
    };

    setUpiId(customUpiId);
    setPaymentMethod(method);

    Toast.show({
      type: "success",
      text1: "UPI ID Saved",
      text2: customUpiId,
    });

    router.back();
  };

  const renderPaymentOption = (method: PaymentMethod) => {
    const isSelected =
      selectedMethod?.type === method.type &&
      selectedMethod?.details === method.details;

    return (
      <Pressable
        key={`${method.type}-${method.details || ""}`}
        onPress={() => handleSelectMethod(method)}
        style={{
          borderColor: isSelected ? "#2563eb" : border,
        }}
        className={`flex-row items-center justify-between p-4 rounded-2xl border-2 mb-3 ${
          isSelected ? "bg-blue-500/10" : "bg-card"
        }`}
      >
        <View className="flex-row items-center gap-3">
          <View
            className={`h-12 w-12 rounded-xl items-center justify-center ${
              isSelected
                ? "bg-blue-500/20 border border-blue-500/40"
                : "bg-muted"
            }`}
          >
            <Ionicons
              name={method.icon as any}
              size={24}
              color={isSelected ? "#2563eb" : foreground}
            />
          </View>
          <View>
            <Text
              className={`font-bold ${
                isSelected ? "text-blue-500" : "text-foreground"
              }`}
            >
              {method.label}
            </Text>
            {method.details && (
              <Text className="text-xs text-muted-foreground mt-1">
                {method.details}
              </Text>
            )}
          </View>
        </View>
        {isSelected && (
          <Ionicons name="checkmark-circle" size={24} color="#2563eb" />
        )}
      </Pressable>
    );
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
                Choose
              </Text>
              <Text className="text-2xl font-black text-foreground tracking-tighter">
                Payment Method
              </Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: insets.bottom + 20,
          backgroundColor: bgColor,
        }}
      >
        <View className="p-5">
          <View className="mb-6">
            <Text className="text-sm font-bold text-foreground mb-3 ml-1">
              UPI (Recommended)
            </Text>
            {upiMethods.map(renderPaymentOption)}

            <View className="mt-4 mb-3">
              <Text className="text-sm font-bold text-foreground mb-2 ml-1">
                Enter UPI ID
              </Text>
              <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <View>
                  <TextInput
                    style={{
                      borderColor: border,
                      color: foreground,
                    }}
                    className="h-14 px-4 rounded-2xl border-2 bg-card mb-3"
                    placeholder="yourname@upi"
                    placeholderTextColor={mutedForeground}
                    value={customUpiId}
                    onChangeText={setCustomUpiId}
                    autoCapitalize="none"
                    keyboardType="email-address"
                  />
                  {customUpiId.length > 0 && (
                    <Pressable
                      onPress={handleSaveUpiId}
                      className="h-12 rounded-2xl bg-primary items-center justify-center active:opacity-90"
                    >
                      <Text className="text-primary-foreground font-bold">
                        Use This UPI ID
                      </Text>
                    </Pressable>
                  )}
                </View>
              </TouchableWithoutFeedback>
            </View>
          </View>

          <View className="mb-6">
            <Text className="text-sm font-bold text-foreground mb-3 ml-1">
              Cards
            </Text>
            {cardMethods.map(renderPaymentOption)}
          </View>

          <View className="mb-6">
            <Text className="text-sm font-bold text-foreground mb-3 ml-1">
              Wallets
            </Text>
            {walletMethods.map(renderPaymentOption)}
          </View>

          <View className="mb-6">
            <Text className="text-sm font-bold text-foreground mb-3 ml-1">
              Other Methods
            </Text>
            {renderPaymentOption({
              type: "cod",
              label: "Cash on Delivery",
              icon: "cash",
            })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default SelectPayment;
