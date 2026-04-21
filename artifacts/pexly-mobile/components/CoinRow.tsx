import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { CoinIcon } from "@/components/CoinIcon";
import { Sparkline } from "@/components/Sparkline";
import type { Coin } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

type Props = {
  coin: Coin;
  onPress?: () => void;
  amount?: number;
};

export function CoinRow({ coin, onPress, amount }: Props) {
  const colors = useColors();
  const positive = coin.change24h >= 0;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          borderRadius: colors.radius,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <CoinIcon symbol={coin.symbol} color={coin.color} />
      <View style={styles.middle}>
        <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>
          {coin.name}
        </Text>
        <Text style={[styles.symbol, { color: colors.mutedForeground }]}>
          {amount !== undefined
            ? `${amount.toLocaleString(undefined, { maximumFractionDigits: 4 })} ${coin.symbol}`
            : coin.symbol}
        </Text>
      </View>
      <Sparkline
        data={coin.spark}
        color={positive ? colors.success : colors.destructive}
        width={64}
        height={28}
      />
      <View style={styles.right}>
        <Text style={[styles.price, { color: colors.foreground }]}>
          {amount !== undefined
            ? `$${(amount * coin.price).toLocaleString(undefined, { maximumFractionDigits: 2 })}`
            : `$${coin.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}`}
        </Text>
        <Text
          style={[
            styles.change,
            { color: positive ? colors.success : colors.destructive },
          ]}
        >
          {positive ? "+" : ""}
          {coin.change24h.toFixed(2)}%
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    gap: 12,
  },
  middle: { flex: 1, minWidth: 0 },
  right: { alignItems: "flex-end", minWidth: 80 },
  name: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  symbol: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    marginTop: 2,
  },
  price: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  change: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    marginTop: 2,
  },
});
