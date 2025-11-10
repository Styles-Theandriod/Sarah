// app/index.tsx
import { useRouter } from "expo-router";
import React from "react";
import { FlatList, Text, View } from "react-native";
import { Button } from "../components/ui/Button";
import { useAuth } from "../context/AuthContext";
import type { SavingGoal } from "../types";

export default function Home() {
  const { user, savings } = useAuth();
  const router = useRouter();

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 8 }}>
        Hi {user?.name ?? "there"}, welcome to Sarah
      </Text>

      <Text style={{ marginBottom: 12, color: "#555" }}>
        Your savings goals
      </Text>

      <FlatList
        data={savings}
        keyExtractor={(item: SavingGoal) => item.id}
        ListEmptyComponent={<Text>No savings yet — start one!</Text>}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 14,
              borderRadius: 8,
              backgroundColor: "#f3f6ff",
              marginBottom: 10,
            }}
          >
            <Text style={{ fontWeight: "600" }}>{item.title}</Text>
            <Text style={{ color: "#333", marginTop: 6 }}>
              Saved: ₦{item.saved} • Target: ₦{item.target}
            </Text>
          </View>
        )}
      />

      <View style={{ marginTop: 18 }}>
        <Button
          title="Create Goal"
          onPress={() => router.push("/savings/create")}
        />
      </View>

      <View style={{ marginTop: 12 }}>
        <Button
          title="Talk to Sarah (AI)"
          variant="ghost"
          onPress={() => router.push("/ai/assitant")}
        />
      </View>
    </View>
  );
}
