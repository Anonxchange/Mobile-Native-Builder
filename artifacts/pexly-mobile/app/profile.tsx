import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAuth } from "@/contexts/AuthContext";
import { useColors } from "@/hooks/useColors";

type Item = {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  hint?: string;
};

const SECTIONS: { title: string; items: Item[] }[] = [
  {
    title: "Account",
    items: [
      { icon: "user", label: "Personal info" },
      { icon: "shield", label: "Security", hint: "2FA enabled" },
      { icon: "check-circle", label: "Verification", hint: "Level 2" },
      { icon: "credit-card", label: "Payment methods" },
    ],
  },
  {
    title: "Preferences",
    items: [
      { icon: "globe", label: "Language", hint: "English" },
      { icon: "dollar-sign", label: "Currency", hint: "USD" },
      { icon: "bell", label: "Notifications" },
      { icon: "moon", label: "Appearance" },
    ],
  },
  {
    title: "Support",
    items: [
      { icon: "help-circle", label: "Help center" },
      { icon: "message-circle", label: "Contact support" },
      { icon: "file-text", label: "Terms & privacy" },
    ],
  },
];

export default function ProfileScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, signOut } = useAuth();

  const initial = (user?.email ?? "P").trim().charAt(0).toUpperCase();
  const displayName = user?.email?.split("@")[0] ?? "Guest";

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.header,
          { paddingTop: insets.top + 8, borderBottomColor: colors.border },
        ]}
      >
        <Pressable
          onPress={() => router.back()}
          style={[styles.iconBtn, { backgroundColor: colors.surface }]}
          hitSlop={10}
        >
          <Feather name="x" size={18} color={colors.foreground} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>
          Profile
        </Text>
        <Pressable
          style={[styles.iconBtn, { backgroundColor: colors.surface }]}
          hitSlop={10}
        >
          <Feather name="settings" size={18} color={colors.foreground} />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.userBlock}>
          <View
            style={[
              styles.avatar,
              { backgroundColor: colors.cardDark },
            ]}
          >
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
          <Text style={[styles.userName, { color: colors.foreground }]}>
            {displayName}
          </Text>
          <Text style={[styles.userEmail, { color: colors.mutedForeground }]}>
            {user?.email ?? "Not signed in"}
          </Text>

          {!user ? (
            <Pressable
              onPress={() => router.push("/auth")}
              style={[styles.primaryBtn, { backgroundColor: colors.foreground }]}
            >
              <Text style={styles.primaryBtnText}>Sign in</Text>
            </Pressable>
          ) : null}
        </View>

        {user ? (
          <View
            style={[
              styles.statsCard,
              { backgroundColor: colors.cardLime, borderRadius: colors.radius + 4 },
            ]}
          >
            <View style={styles.statItem}>
              <Text style={styles.statValue}>$3,254</Text>
              <Text style={styles.statLabel}>Portfolio</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Trades</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>L2</Text>
              <Text style={styles.statLabel}>Verified</Text>
            </View>
          </View>
        ) : null}

        {SECTIONS.map((section) => (
          <View key={section.title} style={{ marginTop: 24 }}>
            <Text
              style={[
                styles.sectionTitle,
                { color: colors.mutedForeground },
              ]}
            >
              {section.title.toUpperCase()}
            </Text>
            <View
              style={[
                styles.itemList,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  borderRadius: colors.radius,
                },
              ]}
            >
              {section.items.map((item, i) => (
                <View key={item.label}>
                  <Pressable style={({ pressed }) => [styles.item, { opacity: pressed ? 0.7 : 1 }]}>
                    <View
                      style={[
                        styles.itemIcon,
                        { backgroundColor: colors.surface },
                      ]}
                    >
                      <Feather name={item.icon} size={16} color={colors.foreground} />
                    </View>
                    <Text style={[styles.itemLabel, { color: colors.foreground }]}>
                      {item.label}
                    </Text>
                    {item.hint ? (
                      <Text
                        style={[
                          styles.itemHint,
                          { color: colors.mutedForeground },
                        ]}
                      >
                        {item.hint}
                      </Text>
                    ) : null}
                    <Feather
                      name="chevron-right"
                      size={16}
                      color={colors.mutedForeground}
                    />
                  </Pressable>
                  {i < section.items.length - 1 ? (
                    <View
                      style={[styles.divider, { backgroundColor: colors.border }]}
                    />
                  ) : null}
                </View>
              ))}
            </View>
          </View>
        ))}

        {user ? (
          <Pressable
            onPress={async () => {
              await signOut();
              router.back();
            }}
            style={[
              styles.signOut,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                borderRadius: colors.radius,
              },
            ]}
          >
            <Feather name="log-out" size={16} color={colors.destructive} />
            <Text style={[styles.signOutText, { color: colors.destructive }]}>
              Sign out
            </Text>
          </Pressable>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  userBlock: {
    alignItems: "center",
    paddingTop: 28,
    paddingBottom: 8,
    paddingHorizontal: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 32,
    fontFamily: "Inter_700Bold",
  },
  userName: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    marginTop: 14,
    letterSpacing: -0.4,
  },
  userEmail: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    marginTop: 2,
  },
  primaryBtn: {
    marginTop: 18,
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 999,
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
    fontSize: 14,
  },
  statsCard: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginTop: 20,
    paddingVertical: 18,
    alignItems: "center",
  },
  statItem: { flex: 1, alignItems: "center" },
  statValue: {
    color: "#0A0A0A",
    fontSize: 18,
    fontFamily: "Inter_700Bold",
  },
  statLabel: {
    color: "#0A0A0A",
    opacity: 0.6,
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: "rgba(0,0,0,0.15)",
  },
  sectionTitle: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1,
    paddingHorizontal: 24,
    marginBottom: 8,
  },
  itemList: {
    marginHorizontal: 20,
    borderWidth: 1,
    overflow: "hidden",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  itemIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  itemLabel: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_500Medium",
  },
  itemHint: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  divider: {
    height: 1,
    marginLeft: 60,
  },
  signOut: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginHorizontal: 20,
    marginTop: 28,
    paddingVertical: 14,
    borderWidth: 1,
  },
  signOutText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
});
