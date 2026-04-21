import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Header } from "@/components/Header";
import { ScreenContainer } from "@/components/ScreenContainer";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceTile } from "@/components/ServiceTile";
import { GIFT_CARDS } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export default function ServicesScreen() {
  const colors = useColors();

  return (
    <ScreenContainer>
      <Header subtitle="Services" title="Spend crypto" />

      <View style={styles.grid}>
        <ServiceTile
          variant="lime"
          title="Gift Cards"
          subtitle="200+ brands, instant delivery"
          icon="gift"
        />
        <ServiceTile
          variant="dark"
          title="Crypto‑to‑Bank"
          subtitle="Withdraw to any bank"
          icon="briefcase"
        />
      </View>

      <View style={[styles.grid, { marginTop: 10 }]}>
        <ServiceTile title="Shop" subtitle="Pay merchants in BTC, USDT" icon="shopping-bag" />
        <ServiceTile title="Mobile Top‑up" subtitle="170+ countries" icon="smartphone" />
      </View>

      <View style={[styles.grid, { marginTop: 10 }]}>
        <ServiceTile title="Utility Bills" subtitle="Electric, water, internet" icon="zap" />
        <ServiceTile title="More" subtitle="Coming soon" icon="grid" />
      </View>

      <SectionHeader title="Gift cards" actionLabel="Browse all" />
      <View style={styles.gcGrid}>
        {GIFT_CARDS.map((g) => (
          <Pressable
            key={g.id}
            style={({ pressed }) => [
              styles.gcCard,
              {
                backgroundColor: g.color,
                borderRadius: colors.radius,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            <View style={[styles.gcDiscount, { backgroundColor: colors.accent }]}>
              <Text style={styles.gcDiscountText}>-{g.discount}%</Text>
            </View>
            <Text style={styles.gcBrand}>{g.brand}</Text>
            <Text style={styles.gcCat}>{g.category}</Text>
          </Pressable>
        ))}
      </View>

      <SectionHeader title="Crypto‑to‑Bank" />
      <View
        style={[
          styles.c2bCard,
          { backgroundColor: colors.cardDark, borderRadius: colors.radius + 4 },
        ]}
      >
        <Text style={styles.c2bLabel}>You send</Text>
        <Text style={styles.c2bAmount}>0.05 BTC</Text>
        <View style={styles.c2bDivider} />
        <Text style={styles.c2bLabel}>Bank receives</Text>
        <Text style={styles.c2bAmount}>≈ $4,821.02</Text>
        <View style={styles.c2bRow}>
          <Text style={styles.c2bMeta}>Fee 0.45%</Text>
          <Text style={styles.c2bMeta}>Arrives in ~12 min</Text>
        </View>
        <Pressable style={[styles.c2bBtn, { backgroundColor: colors.accent }]}>
          <Text style={styles.c2bBtnText}>Withdraw to bank</Text>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 10,
    marginTop: 8,
  },
  gcGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 20,
    gap: 10,
  },
  gcCard: {
    width: "48%",
    minHeight: 110,
    padding: 14,
    justifyContent: "space-between",
  },
  gcDiscount: {
    alignSelf: "flex-end",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  gcDiscountText: {
    color: "#0A0A0A",
    fontFamily: "Inter_700Bold",
    fontSize: 11,
  },
  gcBrand: {
    color: "#FFFFFF",
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    marginTop: 12,
  },
  gcCat: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    marginTop: 2,
  },
  c2bCard: {
    marginHorizontal: 20,
    padding: 20,
  },
  c2bLabel: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    marginBottom: 6,
  },
  c2bAmount: {
    color: "#FFFFFF",
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.6,
  },
  c2bDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
    marginVertical: 16,
  },
  c2bRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  c2bMeta: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  c2bBtn: {
    marginTop: 18,
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: "center",
  },
  c2bBtnText: {
    color: "#0A0A0A",
    fontFamily: "Inter_700Bold",
    fontSize: 14,
  },
});
