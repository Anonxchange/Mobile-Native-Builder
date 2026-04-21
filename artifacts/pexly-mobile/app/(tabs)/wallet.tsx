import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { CoinRow } from "@/components/CoinRow";
import { Header } from "@/components/Header";
import { QuickActions } from "@/components/QuickActions";
import { ScreenContainer } from "@/components/ScreenContainer";
import { SectionHeader } from "@/components/SectionHeader";
import { COINS, HOLDINGS, TRANSACTIONS } from "@/constants/data";
import { useColors } from "@/hooks/useColors";

const TABS = ["Assets", "Activity"] as const;
type Tab = (typeof TABS)[number];

const TX_ICON: Record<string, keyof typeof Feather.glyphMap> = {
  send: "arrow-up-right",
  receive: "arrow-down-left",
  swap: "refresh-cw",
  buy: "plus",
  stake: "lock",
};

export default function WalletScreen() {
  const colors = useColors();
  const [tab, setTab] = useState<Tab>("Assets");

  const total = HOLDINGS.reduce((sum, h) => {
    const c = COINS.find((c) => c.id === h.coinId);
    return sum + (c ? c.price * h.amount : 0);
  }, 0);

  return (
    <ScreenContainer>
      <Header subtitle="Wallet" title="Balances" />

      <View
        style={[
          styles.balanceCard,
          { backgroundColor: colors.cardDark, borderRadius: colors.radius + 8 },
        ]}
      >
        <Text style={styles.balanceLabel}>Total wallet value</Text>
        <Text style={styles.balanceAmount}>
          ${total.toLocaleString(undefined, { maximumFractionDigits: 2 })}
        </Text>
        <View style={styles.featureRow}>
          <View style={[styles.featureChip, { backgroundColor: colors.accent }]}>
            <Feather name="credit-card" size={12} color="#0A0A0A" />
            <Text style={styles.featureChipText}>Visa Card</Text>
          </View>
          <View style={[styles.featureChip, { backgroundColor: "#FFFFFF" }]}>
            <Feather name="zap" size={12} color="#F59E0B" />
            <Text style={[styles.featureChipText, { color: "#0A0A0A" }]}>
              Lightning
            </Text>
          </View>
        </View>
      </View>

      <View style={{ marginTop: 18 }}>
        <QuickActions
          actions={[
            { key: "send", label: "Send", icon: "arrow-up-right" },
            { key: "receive", label: "Receive", icon: "arrow-down-left" },
            { key: "card", label: "Card", icon: "credit-card" },
            { key: "ln", label: "Lightning", icon: "zap" },
          ]}
        />
      </View>

      <View style={styles.tabRow}>
        {TABS.map((t) => {
          const active = t === tab;
          return (
            <Pressable
              key={t}
              onPress={() => setTab(t)}
              style={styles.tabBtn}
            >
              <Text
                style={[
                  styles.tabText,
                  {
                    color: active ? colors.foreground : colors.mutedForeground,
                  },
                ]}
              >
                {t}
              </Text>
              {active ? (
                <View
                  style={[styles.tabUnderline, { backgroundColor: colors.accent }]}
                />
              ) : null}
            </Pressable>
          );
        })}
      </View>

      {tab === "Assets" ? (
        <View style={{ paddingHorizontal: 20, gap: 8, marginTop: 12 }}>
          {HOLDINGS.map((h) => {
            const c = COINS.find((c) => c.id === h.coinId);
            if (!c) return null;
            return <CoinRow key={c.id} coin={c} amount={h.amount} />;
          })}
        </View>
      ) : (
        <View style={{ paddingHorizontal: 20, gap: 8, marginTop: 12 }}>
          {TRANSACTIONS.map((tx) => {
            const c = COINS.find((c) => c.id === tx.coinId);
            const isOut = tx.type === "send";
            return (
              <View
                key={tx.id}
                style={[
                  styles.txRow,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    borderRadius: colors.radius,
                  },
                ]}
              >
                <View
                  style={[
                    styles.txIcon,
                    { backgroundColor: colors.surface },
                  ]}
                >
                  <Feather
                    name={TX_ICON[tx.type] ?? "circle"}
                    size={16}
                    color={colors.foreground}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.txTitle, { color: colors.foreground }]}>
                    {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)} {c?.symbol}
                  </Text>
                  <Text
                    style={[styles.txMeta, { color: colors.mutedForeground }]}
                    numberOfLines={1}
                  >
                    {tx.counterparty} · {new Date(tx.date).toLocaleDateString()}
                  </Text>
                </View>
                <View style={{ alignItems: "flex-end" }}>
                  <Text
                    style={[
                      styles.txAmount,
                      {
                        color: isOut ? colors.foreground : colors.success,
                      },
                    ]}
                  >
                    {isOut ? "-" : "+"}
                    {tx.amount} {c?.symbol}
                  </Text>
                  <Text
                    style={[styles.txMeta, { color: colors.mutedForeground }]}
                  >
                    ${tx.fiatValue.toLocaleString()}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      )}

      <SectionHeader title="Pexly Visa Card" actionLabel="Manage" />
      <View
        style={[
          styles.visaCard,
          { backgroundColor: colors.cardDark, borderRadius: colors.radius + 8 },
        ]}
      >
        <View style={styles.visaTop}>
          <Text style={styles.visaBrand}>PEXLY</Text>
          <Feather name="wifi" size={18} color="#FFFFFF" style={{ transform: [{ rotate: "90deg" }] }} />
        </View>
        <Text style={styles.visaNumber}>•••• •••• •••• 4421</Text>
        <View style={styles.visaBottom}>
          <View>
            <Text style={styles.visaSub}>Available</Text>
            <Text style={styles.visaAmount}>$2,840.12</Text>
          </View>
          <View style={[styles.visaLogo, { backgroundColor: colors.accent }]}>
            <Text style={styles.visaLogoText}>VISA</Text>
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  balanceCard: {
    marginHorizontal: 20,
    padding: 22,
  },
  balanceLabel: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    marginBottom: 6,
  },
  balanceAmount: {
    color: "#FFFFFF",
    fontSize: 36,
    fontFamily: "Inter_700Bold",
    letterSpacing: -1.2,
  },
  featureRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 16,
  },
  featureChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  featureChipText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    color: "#0A0A0A",
  },
  tabRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginTop: 24,
    gap: 24,
  },
  tabBtn: { paddingVertical: 8 },
  tabText: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  tabUnderline: {
    height: 3,
    borderRadius: 2,
    marginTop: 6,
  },
  txRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
    borderWidth: 1,
  },
  txIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  txTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  txMeta: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    marginTop: 2,
  },
  txAmount: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  visaCard: {
    marginHorizontal: 20,
    padding: 24,
    minHeight: 200,
    justifyContent: "space-between",
  },
  visaTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  visaBrand: {
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
    fontSize: 18,
    letterSpacing: 2,
  },
  visaNumber: {
    color: "#FFFFFF",
    fontFamily: "Inter_500Medium",
    fontSize: 18,
    letterSpacing: 3,
    marginTop: 24,
  },
  visaBottom: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginTop: 24,
  },
  visaSub: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 11,
    fontFamily: "Inter_500Medium",
  },
  visaAmount: {
    color: "#FFFFFF",
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    marginTop: 2,
  },
  visaLogo: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  visaLogoText: {
    color: "#0A0A0A",
    fontFamily: "Inter_700Bold",
    fontSize: 14,
    letterSpacing: 1,
  },
});
