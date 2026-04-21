import { Feather } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { CoinRow } from "@/components/CoinRow";
import { Header } from "@/components/Header";
import { ScreenContainer } from "@/components/ScreenContainer";
import { SectionHeader } from "@/components/SectionHeader";
import { COINS } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

const SEGMENTS = ["Spot", "Swap", "Perpetual", "Buy Crypto"] as const;
type Segment = (typeof SEGMENTS)[number];

export default function MarketsScreen() {
  const colors = useColors();
  const [segment, setSegment] = useState<Segment>("Spot");
  const [query, setQuery] = useState("");
  const [calcAmount, setCalcAmount] = useState("0.5");

  const filtered = useMemo(
    () =>
      COINS.filter(
        (c) =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.symbol.toLowerCase().includes(query.toLowerCase())
      ),
    [query]
  );

  const btc = COINS[0]!;
  const calcUsd = (parseFloat(calcAmount) || 0) * btc.price;

  return (
    <ScreenContainer>
      <Header subtitle="Markets" title="Trade" />

      <View
        style={[
          styles.searchBar,
          { backgroundColor: colors.surface, borderRadius: colors.radius },
        ]}
      >
        <Feather name="search" size={16} color={colors.mutedForeground} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search markets"
          placeholderTextColor={colors.mutedForeground}
          style={[styles.searchInput, { color: colors.foreground }]}
        />
      </View>

      <View style={styles.segmentRow}>
        {SEGMENTS.map((s) => {
          const active = s === segment;
          return (
            <Pressable
              key={s}
              onPress={() => setSegment(s)}
              style={[
                styles.segmentBtn,
                {
                  backgroundColor: active ? colors.cardDark : colors.surface,
                  borderRadius: colors.radius,
                },
              ]}
            >
              <Text
                style={[
                  styles.segmentText,
                  { color: active ? "#FFFFFF" : colors.foreground },
                ]}
              >
                {s}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <SectionHeader title={`${segment} markets`} actionLabel="Filter" />
      <View style={{ paddingHorizontal: 20, gap: 8 }}>
        {filtered.map((c) => (
          <CoinRow key={c.id} coin={c} />
        ))}
      </View>

      <SectionHeader title="Bitcoin calculator" />
      <View
        style={[
          styles.calc,
          {
            backgroundColor: colors.cardDark,
            marginHorizontal: 20,
            borderRadius: colors.radius + 4,
          },
        ]}
      >
        <Text style={styles.calcLabel}>Amount</Text>
        <View style={styles.calcRow}>
          <TextInput
            value={calcAmount}
            onChangeText={setCalcAmount}
            keyboardType="decimal-pad"
            style={styles.calcInput}
            placeholderTextColor="#666"
          />
          <View style={[styles.calcSymbol, { backgroundColor: colors.accent }]}>
            <Text style={styles.calcSymbolText}>BTC</Text>
          </View>
        </View>
        <View style={styles.calcDivider} />
        <Text style={styles.calcLabel}>Equivalent</Text>
        <Text style={styles.calcResult}>
          ${calcUsd.toLocaleString(undefined, { maximumFractionDigits: 2 })}
        </Text>
        <Text style={styles.calcMeta}>
          1 BTC = ${btc.price.toLocaleString()}
        </Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    marginTop: 4,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    padding: 0,
  },
  segmentRow: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 20,
    marginTop: 14,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
  },
  segmentText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  calc: {
    padding: 20,
  },
  calcLabel: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    marginBottom: 8,
  },
  calcRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  calcInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    padding: 0,
  },
  calcSymbol: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  calcSymbolText: {
    color: "#0A0A0A",
    fontFamily: "Inter_700Bold",
    fontSize: 13,
  },
  calcDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
    marginVertical: 16,
  },
  calcResult: {
    color: "#FFFFFF",
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.6,
  },
  calcMeta: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    marginTop: 4,
  },
});
