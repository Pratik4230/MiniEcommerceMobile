import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { Uniwind, useUniwind } from "uniwind";

export const ThemeSwitcher = () => {
  const { theme, hasAdaptiveThemes } = useUniwind();

  const themes = [
    { name: "light", label: "Light Mode", icon: "sunny-outline" },
    { name: "dark", label: "Dark Mode", icon: "moon-outline" },
    { name: "system", label: "System Default", icon: "settings-outline" },
  ] as const;
  const activeTheme = hasAdaptiveThemes ? "system" : theme;

  return (
    <View className="gap-3">
      {themes.map((t) => (
        <Pressable
          key={t.name}
          onPress={() => Uniwind.setTheme(t.name)}
          className={`
            flex-row items-center px-5 py-4 rounded-2xl border
            ${
              activeTheme === t.name
                ? "bg-primary border-primary shadow-lg shadow-blue-500/20"
                : "bg-muted border-border"
            }
          `}
        >
          <View
            className={`
              h-10 w-10 rounded-xl items-center justify-center mr-4
              ${activeTheme === t.name ? "bg-white/20" : "bg-card"}
            `}
          >
            <Ionicons
              name={t.icon as any}
              size={20}
              color={
                activeTheme === t.name ? "white" : "var(--color-foreground)"
              }
            />
          </View>

          <View className="flex-1">
            <Text
              className={`font-bold text-sm tracking-tight ${
                activeTheme === t.name
                  ? "text-primary-foreground"
                  : "text-foreground"
              }`}
            >
              {t.label}
            </Text>
            {activeTheme === t.name && (
              <Text className="text-primary-foreground/70 text-[10px] uppercase font-bold tracking-widest mt-0.5">
                Active
              </Text>
            )}
          </View>

          {activeTheme === t.name && (
            <Ionicons name="checkmark-circle" size={24} color="white" />
          )}
        </Pressable>
      ))}
    </View>
  );
};
