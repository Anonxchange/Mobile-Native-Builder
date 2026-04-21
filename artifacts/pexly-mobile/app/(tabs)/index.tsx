import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { CoinIcon } from "@/components/CoinIcon";
import { Header } from "@/components/Header";
import { PortfolioCard } from "@/components/PortfolioCard";
import { QuickActions } from "@/components/QuickActions";
import { ScreenContainer } from "@/components/ScreenContainer";
import { SectionHeader } from "@/components/SectionHeader";
import { Sparkline } from "@/components/Sparkline";
import { COINS, NEWS, PREDICTIONS } from "@/constants/data";
import { useAuth } from "@/contexts/AuthContext";
import { useColors } from "@/hooks/useColors";

export default function HomeScreen() {
  const colors = useColors();
  const router = useRouter();
  const { user } = useAuth();

  const greeting = user?.email
    ? `Welcome back, ${user.email.split("@")[0]}`
    : "Welcome to Pexly";

  return (
    <ScreenContainer>
      <Header subtitle={greeting} title="Home" />

      <PortfolioCard />

      <View style={{ marginTop: 18 }}>
        <QuickActions
          actions={[
            { key: "buy", label: "Buy", icon: "plus", onPress: () => router.push("/(tabs)/markets") },
            { key: "swap", label: "Swap", icon: "refresh-cw", onPress: () => router.push("/(tabs)/markets") },
            { key: "send", label: "Send", icon: "arrow-up-right", onPress: () => router.push("/(tabs)/wallet") },
            { key: "receive", label: "Receive", icon: "arrow-down-left", onPress: () => router.push("/(tabs)/wallet") },
          ]}
        />
      </View>

      <SectionHeader title="Trending" actionLabel="See all" onAction={() => router.push("/(tabs)/markets")} />
      <View style={styles.trendingRow}>
        {COINS.slice(0, 3).map((c) => {
          const positive = c.change24h >= 0;
          return (
            <Pressable
              key={c.id}
              onPress={() => router.push("/(tabs)/markets")}
              style={({ pressed }) => [
                styles.trendingCard,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  borderRadius: colors.radius,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <View style={styles.trendingTop}>
                <CoinIcon symbol={c.symbol} color={c.color} size={28} />
                <Text
                  style={[
                    styles.trendingChange,
                    { color: positive ? colors.success : colors.destructive },
                  ]}
                >
                  {positive ? "+" : ""}
                  {c.change24h.toFixed(2)}%
                </Text>
              </View>
              <Text style={[styles.trendingName, { color: colors.foreground }]}>
                {c.symbol}
              </Text>
              <Text
                style={[styles.trendingPrice, { color: colors.mutedForeground }]}
              >
                ${c.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </Text>
              <View style={{ marginTop: 8 }}>
                <Sparkline
                  data={c.spark}
                  color={positive ? colors.success : colors.destructive}
                  width={100}
                  height={28}
                />
              </View>
            </Pressable>
          );
        })}
      </View>

      <SectionHeader title="AI Predictions" actionLabel="See all" />
      <View style={{ paddingHorizontal: 20, gap: 10 }}>
        {PREDICTIONS.map((p) => {
          const c = COINS.find((c) => c.id === p.coinId);
          if (!c) return null;
          const up = p.direction === "up";
          return (
            <View
              key={p.id}
              style={[
                styles.predRow,
                {
                  backgroundColor: colors.cardDark,
                  borderRadius: colors.radius,
                },
              ]}
            >
              <CoinIcon symbol={c.symbol} color={c.color} size={36} />
              <View style={{ flex: 1 }}>
                <Text style={styles.predTitle}>
                  {c.name} • {p.horizon}
                </Text>
                <Text style={styles.predSub}>
                  Target ${p.target.toLocaleString()} ·{" "}
                  {Math.round(p.confidence * 100)}% confidence
                </Text>
              </View>
              <View
                style={[
                  styles.predBadge,
                  { backgroundColor: up ? colors.accent : "#3F3F3F" },
                ]}
              >
                <Feather
                  name={up ? "trending-up" : "trending-down"}
                  size={14}
                  color={up ? "#0A0A0A" : "#FFFFFF"}
                />
              </View>
            </View>
          );
        })}
      </View>

      <SectionHeader title="Market news" actionLabel="More" />
      <View style={{ paddingHorizontal: 20, gap: 10 }}>
        {NEWS.map((n) => (
          <Pressable
            key={n.id}
            style={({ pressed }) => [
              styles.newsCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                borderRadius: colors.radius,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            <View
              style={[
                styles.newsCat,
                {
                  backgroundColor:
                    n.sentiment === "bullish"
                      ? colors.accent
                      : n.sentiment === "bearish"
                        ? "#FFE0E0"
                        : colors.surface,
                },
              ]}
            >
              <Text style={styles.newsCatText}>{n.category}</Text>
            </View>
            <Text style={[styles.newsTitle, { color: colors.foreground }]}>
              {n.title}
            </Text>
            <Text style={[styles.newsMeta, { color: colors.mutedForeground }]}>
              {n.source} · {n.time} ago
            </Text>
          </Pressable>
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  trendingRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 10,
  },
  trendingCard: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
  },
  trendingTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  trendingChange: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
  },
  trendingName: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    marginTop: 12,
  },
  trendingPrice: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    marginTop: 2,
  },
  predRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
  },
  predTitle: {
    color: "#FFFFFF",
    fontFamily: "Inter_600SemiBold",
    fontSize: 14,
  },
  predSub: {
    color: "rgba(255,255,255,0.6)",
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    marginTop: 2,
  },
  predBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  newsCard: {
    padding: 16,
    borderWidth: 1,
  },
  newsCat: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  newsCatText: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    color: "#0A0A0A",
  },
  newsTitle: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    lineHeight: 20,
  },
  newsMeta: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    marginTop: 6,
  },
});
