import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { COINS, HOLDINGS } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

export function PortfolioCard() {
  const colors = useColors();
  const [hidden, setHidden] = useState(false);

  const total = HOLDINGS.reduce((sum, h) => {
    const c = COINS.find((c) => c.id === h.coinId);
    return sum + (c ? c.price * h.amount : 0);
  }, 0);
  const change = 2.84;

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.cardLime, borderRadius: colors.radius + 8 },
      ]}
    >
      <View style={styles.topRow}>
        <View>
          <Text style={[styles.label, { color: colors.cardLimeForeground }]}>
            Total balance
          </Text>
          <Text style={[styles.amount, { color: colors.cardLimeForeground }]}>
            {hidden ? "•••••••" : `$${total.toLocaleString(undefined, { maximumFractionDigits: 2 })}`}
          </Text>
        </View>
        <Pressable
          onPress={() => setHidden((v) => !v)}
          style={styles.eyeBtn}
          hitSlop={10}
        >
          <Feather
            name={hidden ? "eye-off" : "eye"}
            size={18}
            color={colors.cardLimeForeground}
          />
        </Pressable>
      </View>

      <View style={styles.changeRow}>
        <View style={styles.pill}>
          <Feather name="trending-up" size={12} color="#FFFFFF" />
          <Text style={styles.pillText}>+{change.toFixed(2)}%</Text>
        </View>
        <Text style={[styles.changeUsd, { color: colors.cardLimeForeground }]}>
          +${(total * (change / 100)).toFixed(2)} today
        </Text>
      </View>

      <View style={styles.assetsRow}>
        {HOLDINGS.slice(0, 4).map((h) => {
          const c = COINS.find((c) => c.id === h.coinId);
          if (!c) return null;
          return (
            <View
              key={c.id}
              style={[styles.assetDot, { backgroundColor: c.color }]}
            >
              <Text style={styles.assetText}>{c.symbol.slice(0, 1)}</Text>
            </View>
          );
        })}
        <Text
          style={[styles.assetCount, { color: colors.cardLimeForeground }]}
        >
          {HOLDINGS.length} assets
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 20,
    padding: 22,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  label: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    opacity: 0.7,
    marginBottom: 6,
  },
  amount: {
    fontSize: 38,
    fontFamily: "Inter_700Bold",
    letterSpacing: -1.4,
  },
  eyeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(0,0,0,0.08)",
    alignItems: "center",
    justifyContent: "center",
  },
  changeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    gap: 8,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#0A0A0A",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  pillText: {
    color: "#FFFFFF",
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
  },
  changeUsd: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    opacity: 0.75,
  },
  assetsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 18,
    gap: 6,
  },
  assetDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#DFFF6D",
  },
  assetText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontFamily: "Inter_700Bold",
  },
  assetCount: {
    marginLeft: 6,
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    opacity: 0.7,
  },
});
