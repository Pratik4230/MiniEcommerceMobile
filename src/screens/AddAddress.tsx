import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Keyboard,
  Pressable,
  View as RNView,
  Text,
  TextInput,
  TouchableWithoutFeedback,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useCSSVariable, withUniwind } from "uniwind";
import { useAddressStore } from "../store/useAddressStore";

const View = withUniwind(RNView);

type AddressType = "Home" | "Work" | "Other";

const AddAddress = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const foreground = useCSSVariable("--color-foreground") as string;
  const mutedForeground = useCSSVariable("--color-muted-foreground") as string;
  const cardColor = useCSSVariable("--color-card") as string;
  const bgColor = useCSSVariable("--color-background") as string;
  const border = useCSSVariable("--color-border") as string;

  const addAddress = useAddressStore((state) => state.addAddress);

  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [addressType, setAddressType] = useState<AddressType>("Home");

  const handleSave = () => {
    if (
      !fullName ||
      !phoneNumber ||
      !addressLine1 ||
      !city ||
      !state ||
      !pinCode
    ) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);

      Toast.show({
        type: "error",
        text1: "Missing Fields",
        text2: "Please fill all required fields",
      });
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    addAddress({
      fullName,
      phoneNumber,
      addressLine1,
      addressLine2,
      city,
      state,
      pinCode,
      addressType,
      isDefault: false,
    });

    Toast.show({
      type: "success",
      text1: "Address Saved",
      text2: "Your delivery address has been added",
    });

    router.back();
  };

  const renderInput = (
    label: string,
    value: string,
    onChangeText: (text: string) => void,
    placeholder: string,
    optional = false
  ) => (
    <View className="mb-5">
      <Text className="text-sm font-bold text-foreground mb-2 ml-1">
        {label}{" "}
        {optional && <Text className="text-muted-foreground">(Optional)</Text>}
      </Text>
      <TextInput
        style={{
          borderColor: border,
          color: foreground,
        }}
        className="h-14 px-4 rounded-2xl border-2 bg-card"
        placeholder={placeholder}
        placeholderTextColor={mutedForeground}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );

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
                Delivery
              </Text>
              <Text className="text-2xl font-black text-foreground tracking-tighter">
                Add Address
              </Text>
            </View>
          </View>
        </View>
      </View>

      <KeyboardAwareScrollView
        bottomOffset={120}
        contentContainerStyle={{ flexGrow: 1, backgroundColor: bgColor }}
        showsVerticalScrollIndicator={false}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="p-5">
            {renderInput(
              "Full Name",
              fullName,
              setFullName,
              "Enter your full name"
            )}

            {renderInput(
              "Phone Number",
              phoneNumber,
              setPhoneNumber,
              "Enter your phone number"
            )}

            {renderInput(
              "Address Line 1",
              addressLine1,
              setAddressLine1,
              "House/Flat No., Building Name"
            )}

            {renderInput(
              "Address Line 2",
              addressLine2,
              setAddressLine2,
              "Road Name, Area, Colony",
              true
            )}

            <View className="flex-row gap-3 mb-5">
              <View className="flex-1">
                {renderInput("City", city, setCity, "City")}
              </View>
              <View className="flex-1">
                {renderInput("State", state, setState, "State")}
              </View>
            </View>

            {renderInput("PIN Code", pinCode, setPinCode, "PIN Code")}

            <View className="mb-5">
              <Text className="text-sm font-bold text-foreground mb-3 ml-1">
                Address Type
              </Text>
              <View className="flex-row gap-3">
                {(["Home", "Work", "Other"] as AddressType[]).map((type) => (
                  <Pressable
                    key={type}
                    onPress={() => setAddressType(type)}
                    style={{
                      borderColor: addressType === type ? "#2563eb" : border,
                    }}
                    className={`flex-1 h-12 rounded-2xl border-2 items-center justify-center ${
                      addressType === type ? "bg-blue-500/10" : "bg-card"
                    }`}
                  >
                    <Text
                      className={`font-bold ${
                        addressType === type
                          ? "text-blue-500"
                          : "text-muted-foreground"
                      }`}
                    >
                      {type}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAwareScrollView>

      <View
        style={{
          paddingBottom: insets.bottom + 16,
          backgroundColor: cardColor,
        }}
        className="absolute bottom-0 left-0 right-0 px-5 pt-4 border-t border-border"
      >
        <Pressable
          onPress={handleSave}
          className="h-14 rounded-2xl bg-primary items-center justify-center active:opacity-90 shadow-lg shadow-blue-500/30"
        >
          <View className="flex-row items-center gap-2">
            <Ionicons name="checkmark-circle" size={20} color="white" />
            <Text className="text-primary-foreground font-black text-base tracking-tight">
              Save Address
            </Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
};

export default AddAddress;
