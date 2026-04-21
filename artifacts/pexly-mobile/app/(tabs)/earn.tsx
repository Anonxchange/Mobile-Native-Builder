import { Feather } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { CoinIcon } from "@/components/CoinIcon";
import { Header } from "@/components/Header";
import { ScreenContainer } from "@/components/ScreenContainer";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceTile } from "@/components/ServiceTile";
import { COINS, EARN_PRODUCTS } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export default function EarnScreen() {
  const colors = useColors();

  return (
    <ScreenContainer>
      <Header subtitle="Earn" title="Grow your crypto" />

      <View
        style={[
          styles.heroCard,
          { backgroundColor: colors.cardLime, borderRadius: colors.radius + 8 },
        ]}
      >
        <Text style={styles.heroLabel}>Total earnings</Text>
        <Text style={styles.heroAmount}>$184.22</Text>
        <Text style={styles.heroMeta}>Across 3 active products</Text>
        <View style={styles.heroPills}>
          <View style={[styles.heroPill, { backgroundColor: "#0A0A0A" }]}>
            <Feather name="trending-up" size={12} color="#DFFF6D" />
            <Text style={styles.heroPillText}>+$8.40 this week</Text>
          </View>
        </View>
      </View>

      <View style={[styles.grid, { marginTop: 16 }]}>
        <ServiceTile variant="dark" title="Stake" subtitle="Earn rewards on idle crypto" icon="lock" />
        <ServiceTile title="Rewards" subtitle="Daily check‑in & quests" icon="award" />
      </View>
      <View style={[styles.grid, { marginTop: 10 }]}>
        <ServiceTile title="Referral" subtitle="Earn 30% of friends' fees" icon="users" />
        <ServiceTile variant="lime" title="Affiliate" subtitle="Promote Pexly, get paid" icon="share-2" />
      </View>
      <View style={[styles.grid, { marginTop: 10 }]}>
        <ServiceTile title="Predictions" subtitle="AI signals & forecasts" icon="activity" />
        <ServiceTile variant="dark" title="Academy" subtitle="Learn & earn courses" icon="book-open" />
      </View>

      <SectionHeader title="Stake & earn" actionLabel="See all" />
      <View style={{ paddingHorizontal: 20, gap: 10 }}>
        {EARN_PRODUCTS.map((p) => {
          const c = COINS.find((c) => c.id === p.coinId);
          if (!c) return null;
          return (
            <Pressable
              key={p.id}
              style={({ pressed }) => [
                styles.earnRow,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  borderRadius: colors.radius,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <CoinIcon symbol={c.symbol} color={c.color} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.earnName, { color: colors.foreground }]}>
                  {c.name}
                </Text>
                <Text
                  style={[styles.earnSub, { color: colors.mutedForeground }]}
                >
                  {p.type} · {p.term}
                </Text>
              </View>
              <View style={[styles.apyBadge, { backgroundColor: colors.accent }]}>
                <Text style={styles.apyText}>{p.apy.toFixed(1)}%</Text>
                <Text style={styles.apyLabel}>APY</Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      <SectionHeader title="Pexly Academy" />
      <View
        style={[
          styles.acadCard,
          { backgroundColor: colors.cardDark, borderRadius: colors.radius + 4 },
        ]}
      >
        <View style={[styles.acadBadge, { backgroundColor: colors.accent }]}>
          <Text style={styles.acadBadgeText}>NEW</Text>
        </View>
        <Text style={styles.acadTitle}>Master perpetual trading</Text>
        <Text style={styles.acadSub}>
          12 lessons · earn up to $25 in USDT after completion
        </Text>
        <Pressable style={[styles.acadBtn, { backgroundColor: colors.accent }]}>
          <Text style={styles.acadBtnText}>Start learning</Text>
          <Feather name="arrow-right" size={14} color="#0A0A0A" />
        </Pressable>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    marginHorizontal: 20,
    padding: 22,
  },
  heroLabel: {
    color: "#0A0A0A",
    opacity: 0.7,
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    marginBottom: 6,
  },
  heroAmount: {
    color: "#0A0A0A",
    fontSize: 36,
    fontFamily: "Inter_700Bold",
    letterSpacing: -1.2,
  },
  heroMeta: {
    color: "#0A0A0A",
    opacity: 0.6,
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    marginTop: 4,
  },
  heroPills: {
    flexDirection: "row",
    marginTop: 14,
  },
  heroPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  heroPillText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  grid: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 10,
  },
  earnRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
    borderWidth: 1,
  },
  earnName: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  earnSub: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    marginTop: 2,
  },
  apyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: "center",
  },
  apyText: { color: "#0A0A0A", fontFamily: "Inter_700Bold", fontSize: 16 },
  apyLabel: {
    color: "#0A0A0A",
    fontFamily: "Inter_600SemiBold",
    fontSize: 9,
    opacity: 0.7,
    marginTop: -2,
  },
  acadCard: {
    marginHorizontal: 20,
    padding: 22,
  },
  acadBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  acadBadgeText: {
    color: "#0A0A0A",
    fontFamily: "Inter_700Bold",
    fontSize: 10,
    letterSpacing: 0.5,
  },
  acadTitle: {
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
    fontSize: 22,
    marginTop: 14,
    letterSpacing: -0.4,
  },
  acadSub: {
    color: "rgba(255,255,255,0.6)",
    fontFamily: "Inter_500Medium",
    fontSize: 13,
    marginTop: 6,
  },
  acadBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 999,
    marginTop: 18,
  },
  acadBtnText: {
    color: "#0A0A0A",
    fontFamily: "Inter_700Bold",
    fontSize: 13,
  },
});
