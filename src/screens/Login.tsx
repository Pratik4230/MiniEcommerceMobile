import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Keyboard,
  Pressable,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import Toast from "react-native-toast-message";
import { useCSSVariable } from "uniwind";
import * as z from "zod";
import { useAuthStore } from "../store/useAuthStore";
import api from "../utils/api";

const loginSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const Login = () => {
  const mutedForeground = useCSSVariable("--color-muted-foreground") as string;
  const bgColor = useCSSVariable("--color-background") as string;
  const border = useCSSVariable("--color-border") as string;
  const foreground = useCSSVariable("--color-foreground") as string;
  const card = useCSSVariable("--color-card") as string;

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "johnd",
      password: "m38rmF$",
    },
  });

  const login = useMutation({
    mutationFn: async (data: LoginFormValues) => {
      const response = await api.post("/auth/login", data);
      return response.data;
    },
    onSuccess: (data) => {
      if (data.token) {
        useAuthStore.getState().setToken(data.token);
      }
      if (data.user) {
        useAuthStore.getState().setUser(data.user);
      }

      Toast.show({
        type: "success",
        text1: "Login successful",
        text2: "You have successfully logged in",
      });
    },
    onError: (error) => {
      Toast.show({
        type: "error",
        text1: "Login failed",
        text2: "Please check your credentials",
      });
      console.error(error);
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    login.mutate(data);
  };

  return (
    <KeyboardAwareScrollView
      bottomOffset={62}
      contentContainerStyle={{ flexGrow: 1, backgroundColor: bgColor }}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View
          style={{ flex: 1, justifyContent: "center", paddingHorizontal: 32 }}
        >
          <View style={{ marginBottom: 40 }}>
            <Text
              style={{
                fontSize: 36,
                fontWeight: "900",
                color: foreground,
                letterSpacing: -1.5,
              }}
            >
              Welcome back
            </Text>
            <Text
              style={{ color: mutedForeground, marginTop: 8, fontSize: 18 }}
            >
              Sign in to continue to Mobo
            </Text>
          </View>

          <View style={{ gap: 20 }}>
            <View>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "700",
                  color: foreground,
                  marginBottom: 8,
                  marginLeft: 4,
                }}
              >
                Username
              </Text>
              <Controller
                control={control}
                name="username"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={{
                      height: 56,
                      paddingHorizontal: 16,
                      borderRadius: 16,
                      borderWidth: 1.5,
                      borderColor: errors.username ? "#ef4444" : border,
                      backgroundColor: card,
                      color: foreground,
                    }}
                    placeholder="Enter your username"
                    placeholderTextColor={mutedForeground}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    autoCapitalize="none"
                  />
                )}
              />
              {errors.username && (
                <Text
                  style={{
                    color: "#ef4444",
                    fontSize: 12,
                    marginTop: 4,
                    marginLeft: 4,
                  }}
                >
                  {errors.username.message}
                </Text>
              )}
            </View>

            <View>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "700",
                  color: foreground,
                  marginBottom: 8,
                  marginLeft: 4,
                }}
              >
                Password
              </Text>
              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={{
                      height: 56,
                      paddingHorizontal: 16,
                      borderRadius: 16,
                      borderWidth: 1.5,
                      borderColor: errors.password ? "#ef4444" : border,
                      backgroundColor: card,
                      color: foreground,
                    }}
                    placeholder="Enter your password"
                    placeholderTextColor={mutedForeground}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    secureTextEntry
                  />
                )}
              />
              {errors.password && (
                <Text
                  style={{
                    color: "#ef4444",
                    fontSize: 12,
                    marginTop: 4,
                    marginLeft: 4,
                  }}
                >
                  {errors.password.message}
                </Text>
              )}
            </View>

            <Pressable
              onPress={handleSubmit(onSubmit)}
              disabled={login.isPending}
              style={{
                height: 56,
                borderRadius: 16,
                alignItems: "center",
                justifyContent: "center",
                marginTop: 16,
                backgroundColor: "#2563eb",
                opacity: login.isPending ? 0.7 : 1,
              }}
            >
              <Text
                style={{
                  color: "#ffffff",
                  fontWeight: "900",
                  fontSize: 16,
                  textTransform: "uppercase",
                  letterSpacing: 1,
                }}
              >
                {login.isPending ? "Signing in..." : "Sign In"}
              </Text>
            </Pressable>
          </View>

          <View
            style={{ marginTop: 32, alignItems: "center", paddingBottom: 32 }}
          >
            <Pressable>
              <Text style={{ color: mutedForeground, fontWeight: "500" }}>
                Dont have an account?{" "}
                <Text style={{ color: "#2563eb", fontWeight: "700" }}>
                  Sign up
                </Text>
              </Text>
            </Pressable>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAwareScrollView>
  );
};

export default Login;
