import { Feather } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

type Props = {
  title: string;
  subtitle?: string;
  icon: keyof typeof Feather.glyphMap;
  variant?: "white" | "lime" | "dark";
  onPress?: () => void;
};

export function ServiceTile({
  title,
  subtitle,
  icon,
  variant = "white",
  onPress,
}: Props) {
  const colors = useColors();
  const bg =
    variant === "dark"
      ? colors.cardDark
      : variant === "lime"
        ? colors.cardLime
        : colors.card;
  const fg =
    variant === "dark"
      ? colors.cardDarkForeground
      : variant === "lime"
        ? colors.cardLimeForeground
        : colors.cardForeground;
  const iconBg =
    variant === "dark"
      ? colors.accent
      : variant === "lime"
        ? "#0A0A0A"
        : colors.surface;
  const iconColor =
    variant === "dark"
      ? "#0A0A0A"
      : variant === "lime"
        ? colors.accent
        : colors.foreground;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.tile,
        {
          backgroundColor: bg,
          borderRadius: colors.radius,
          opacity: pressed ? 0.85 : 1,
          borderWidth: variant === "white" ? 1 : 0,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={[styles.iconWrap, { backgroundColor: iconBg }]}>
        <Feather name={icon} size={20} color={iconColor} />
      </View>
      <Text style={[styles.title, { color: fg }]} numberOfLines={1}>
        {title}
      </Text>
      {subtitle ? (
        <Text
          style={[styles.subtitle, { color: fg, opacity: 0.6 }]}
          numberOfLines={2}
        >
          {subtitle}
        </Text>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    padding: 16,
    minHeight: 124,
    justifyContent: "space-between",
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: -0.2,
  },
  subtitle: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    marginTop: 4,
  },
});
