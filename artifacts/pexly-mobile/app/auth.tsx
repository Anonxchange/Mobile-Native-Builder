import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAuth } from "@/contexts/AuthContext";
import { useColors } from "@/hooks/useColors";

export default function AuthScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { signInWithPassword, signUpWithPassword } = useAuth();

  const [mode, setMode] = useState<"signIn" | "signUp">("signIn");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setError(null);
    setLoading(true);
    const fn = mode === "signIn" ? signInWithPassword : signUpWithPassword;
    const { error } = await fn(email.trim(), password);
    setLoading(false);
    if (error) {
      setError(error);
      return;
    }
    router.back();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={[styles.inner, { paddingTop: insets.top + 16 }]}>
        <Pressable
          onPress={() => router.back()}
          style={[styles.closeBtn, { backgroundColor: colors.surface }]}
          hitSlop={10}
        >
          <Feather name="x" size={18} color={colors.foreground} />
        </Pressable>

        <View style={[styles.logo, { backgroundColor: colors.accent }]}>
          <Text style={styles.logoText}>P</Text>
        </View>

        <Text style={[styles.title, { color: colors.foreground }]}>
          {mode === "signIn" ? "Welcome back" : "Create your account"}
        </Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          {mode === "signIn"
            ? "Sign in to your Pexly account"
            : "Start trading and earning in minutes"}
        </Text>

        <View style={styles.form}>
          <View
            style={[
              styles.inputWrap,
              { backgroundColor: colors.surface, borderRadius: colors.radius },
            ]}
          >
            <Feather name="mail" size={16} color={colors.mutedForeground} />
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              placeholderTextColor={colors.mutedForeground}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
              style={[styles.input, { color: colors.foreground }]}
            />
          </View>

          <View
            style={[
              styles.inputWrap,
              { backgroundColor: colors.surface, borderRadius: colors.radius },
            ]}
          >
            <Feather name="lock" size={16} color={colors.mutedForeground} />
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              placeholderTextColor={colors.mutedForeground}
              secureTextEntry
              autoComplete="password"
              style={[styles.input, { color: colors.foreground }]}
            />
          </View>

          {error ? (
            <Text style={[styles.error, { color: colors.destructive }]}>
              {error}
            </Text>
          ) : null}

          <Pressable
            onPress={submit}
            disabled={loading || !email || !password}
            style={({ pressed }) => [
              styles.submitBtn,
              {
                backgroundColor: colors.foreground,
                opacity: pressed || loading || !email || !password ? 0.7 : 1,
              },
            ]}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.submitText}>
                {mode === "signIn" ? "Sign in" : "Create account"}
              </Text>
            )}
          </Pressable>

          <Pressable
            onPress={() => {
              setMode((m) => (m === "signIn" ? "signUp" : "signIn"));
              setError(null);
            }}
            style={styles.toggle}
            hitSlop={10}
          >
            <Text style={[styles.toggleText, { color: colors.mutedForeground }]}>
              {mode === "signIn"
                ? "Don't have an account? "
                : "Already have an account? "}
              <Text style={{ color: colors.foreground, fontFamily: "Inter_600SemiBold" }}>
                {mode === "signIn" ? "Sign up" : "Sign in"}
              </Text>
            </Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  inner: { flex: 1, paddingHorizontal: 24 },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-end",
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
  },
  logoText: {
    color: "#0A0A0A",
    fontFamily: "Inter_700Bold",
    fontSize: 32,
  },
  title: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.6,
    marginTop: 24,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    marginTop: 6,
  },
  form: { marginTop: 28, gap: 12 },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_500Medium",
    padding: 0,
  },
  submitBtn: {
    marginTop: 8,
    paddingVertical: 16,
    borderRadius: 999,
    alignItems: "center",
  },
  submitText: {
    color: "#FFFFFF",
    fontFamily: "Inter_700Bold",
    fontSize: 15,
  },
  toggle: {
    alignItems: "center",
    paddingVertical: 12,
  },
  toggleText: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  error: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    paddingHorizontal: 4,
  },
});
