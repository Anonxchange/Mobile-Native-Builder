import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useAuth } from "@/contexts/AuthContext";
import { useColors } from "@/hooks/useColors";

type Props = {
  title?: string;
  subtitle?: string;
  showAvatar?: boolean;
  rightAction?: React.ReactNode;
};

export function Header({
  title,
  subtitle,
  showAvatar = true,
  rightAction,
}: Props) {
  const colors = useColors();
  const router = useRouter();
  const { user } = useAuth();

  const initial = (user?.email ?? "P").trim().charAt(0).toUpperCase();

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {subtitle ? (
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
            {subtitle}
          </Text>
        ) : null}
        {title ? (
          <Text style={[styles.title, { color: colors.foreground }]}>
            {title}
          </Text>
        ) : null}
      </View>
      <View style={styles.right}>
        {rightAction}
        <Pressable
          style={[
            styles.iconBtn,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
          accessibilityLabel="Notifications"
        >
          <Feather name="bell" size={18} color={colors.foreground} />
        </Pressable>
        {showAvatar ? (
          <Pressable
            onPress={() => router.push("/profile")}
            style={[
              styles.avatar,
              { backgroundColor: colors.cardDark },
            ]}
            accessibilityLabel="Profile"
          >
            <Text style={styles.avatarText}>{initial}</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 12,
  },
  left: { flex: 1 },
  right: { flexDirection: "row", alignItems: "center", gap: 10 },
  subtitle: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    marginBottom: 2,
  },
  title: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.6,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
    fontSize: 16,
  },
});
