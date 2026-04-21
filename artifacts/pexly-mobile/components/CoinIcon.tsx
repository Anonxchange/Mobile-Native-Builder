import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  symbol: string;
  color: string;
  size?: number;
};

export function CoinIcon({ symbol, color, size = 40 }: Props) {
  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          { fontSize: size * 0.36 },
        ]}
      >
        {symbol.slice(0, 3)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.3,
  },
});
