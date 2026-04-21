import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

export type QuickAction = {
  key: string;
  label: string;
  icon: keyof typeof Feather.glyphMap;
  onPress?: () => void;
};

type Props = {
  actions: QuickAction[];
};

export function QuickActions({ actions }: Props) {
  const colors = useColors();
  return (
    <View style={styles.row}>
      {actions.map((a) => (
        <Pressable
          key={a.key}
          onPress={() => {
            if (Platform.OS !== "web") {
              Haptics.selectionAsync();
            }
            a.onPress?.();
          }}
          style={({ pressed }) => [
            styles.btn,
            {
              backgroundColor: colors.cardDark,
              opacity: pressed ? 0.85 : 1,
              borderRadius: colors.radius,
            },
          ]}
        >
          <View style={[styles.iconWrap, { backgroundColor: colors.accent }]}>
            <Feather name={a.icon} size={18} color={colors.cardDarkForeground === "#FFFFFF" ? "#0A0A0A" : "#0A0A0A"} />
          </View>
          <Text style={styles.label}>{a.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 20,
  },
  btn: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 8,
    gap: 10,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    color: "#FFFFFF",
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
  },
});
