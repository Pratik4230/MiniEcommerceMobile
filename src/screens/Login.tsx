/// <reference types="uniwind/types" />
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useUniwind } from "uniwind";
import * as z from "zod";

const loginSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const Login = () => {
  const { theme } = useUniwind();
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    console.log("Login Data:", data);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-white dark:bg-zinc-950"
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
          className="px-8"
          showsVerticalScrollIndicator={false}
        >
          <View className="mb-10">
            <Text className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
              Welcome back
            </Text>
            <Text className="text-zinc-500 dark:text-zinc-400 mt-2 text-lg">
              Sign in to continue to Mobo
            </Text>
          </View>

          <View className="gap-5">
            <View>
              <Text className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2 ml-1">
                Username
              </Text>
              <Controller
                control={control}
                name="username"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    className={`
                      h-12 px-4 rounded-xl border
                      bg-zinc-50 dark:bg-zinc-900
                      text-zinc-900 dark:text-zinc-50
                      ${
                        errors.username
                          ? "border-red-500"
                          : "border-zinc-200 dark:border-zinc-800"
                      }
                    `}
                    placeholder="Enter your username"
                    placeholderTextColor={
                      theme === "dark" ? "#52525b" : "#a1a1aa"
                    }
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    autoCapitalize="none"
                  />
                )}
              />
              {errors.username && (
                <Text className="text-red-500 text-xs mt-1 ml-1">
                  {errors.username.message}
                </Text>
              )}
            </View>

            <View>
              <Text className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2 ml-1">
                Password
              </Text>
              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    className={`
                      h-12 px-4 rounded-xl border
                      bg-zinc-50 dark:bg-zinc-900
                      text-zinc-900 dark:text-zinc-50
                      ${
                        errors.password
                          ? "border-red-500"
                          : "border-zinc-200 dark:border-zinc-800"
                      }
                    `}
                    placeholder="Enter your password"
                    placeholderTextColor={
                      theme === "dark" ? "#52525b" : "#a1a1aa"
                    }
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    secureTextEntry
                  />
                )}
              />
              {errors.password && (
                <Text className="text-red-500 text-xs mt-1 ml-1">
                  {errors.password.message}
                </Text>
              )}
            </View>

            <Pressable
              onPress={handleSubmit(onSubmit)}
              disabled={isSubmitting}
              className={`
                h-12 rounded-xl items-center justify-center mt-4
                bg-blue-600 active:bg-blue-700
                ${isSubmitting ? "opacity-70" : "opacity-100"}
              `}
            >
              <Text className="text-white font-semibold text-base">
                {isSubmitting ? "Signing in..." : "Sign In"}
              </Text>
            </Pressable>
          </View>

          <View className="mt-8 items-center pb-8">
            <Pressable>
              <Text className="text-zinc-500 dark:text-zinc-400">
                Dont have an account?{" "}
                <Text className="text-blue-600 dark:text-blue-400 font-medium">
                  Sign up
                </Text>
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default Login;
