import React, { useEffect, useState, useRef } from "react";
import { View, StatusBar, StyleSheet, Animated, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as SplashScreen from "expo-splash-screen";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack } from "expo-router";
import { AuthProvider } from "../context/AuthContext";

SplashScreen.preventAutoHideAsync();

export default function Layout() {
  const [showSplash, setShowSplash] = useState(true);
  const [firstLaunch, setFirstLaunch] = useState<boolean | null>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const router = require("expo-router").useRouter();

  useEffect(() => {
    async function prepare() {
      try {
        // Check if onboarding has been completed
        const isFirstLaunch = await AsyncStorage.getItem("@first_launch");
        setFirstLaunch(isFirstLaunch === null);

        // Simulate splash delay
        await new Promise((res) => setTimeout(res, 1500));
      } catch (e) {
        console.warn(e);
      } finally {
        // Animate fade-in
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }).start(async () => {
          await SplashScreen.hideAsync();
          setShowSplash(false);
        });
      }
    }

    prepare();
  }, []);

  // Show splash screen
  if (showSplash) {
    return (
      <View style={styles.splashContainer}>
        <Animated.Text style={[styles.splashText, { opacity: fadeAnim }]}>
          Sarah
        </Animated.Text>
      </View>
    );
  }

  // Wait until firstLaunch is determined
  if (firstLaunch === null) return null;

  // Show onboarding if first launch
  if (firstLaunch) {
    router.replace("/onboarding");
    AsyncStorage.setItem("@first_launch", "true");
    return null;
  }

  // Main app with tabs
  return (
    <AuthProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="dark-content" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="tabs/home" /> {/* First tab screen */}
          <Stack.Screen name="auth/login" />
          <Stack.Screen name="savings/index" />
          <Stack.Screen name="savings/create" />
          <Stack.Screen name="ai/assistant" />
        </Stack>
      </SafeAreaView>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
  },
  splashText: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#fff",
    letterSpacing: 2,
  },
});
