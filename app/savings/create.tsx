// app/savings/create.tsx
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Text, View } from "react-native";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input"; // Update this path if Input is located elsewhere
import { useAuth } from "../../context/AuthContext";

export default function CreateSaving() {
  const [title, setTitle] = useState("");
  const [target, setTarget] = useState("");
  const { addSaving } = useAuth();
  const router = useRouter();

  const handleCreate = () => {
    const t = Number(target) || 0;
    addSaving({ title, target: t });
    router.back();
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 12 }}>
        Create Saving Goal
      </Text>
      <Input
        placeholder="Goal title (e.g., New Laptop)"
        value={title}
        onChangeText={setTitle}
      />
      <Input
        placeholder="Target amount (₦)"
        value={target}
        onChangeText={setTarget}
        keyboardType="numeric"
      />
      <View style={{ marginTop: 12 }}>
        <Button title="Create" onPress={handleCreate} />
      </View>
    </View>
  );
}
