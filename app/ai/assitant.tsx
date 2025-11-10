// app/ai/assistant.tsx
import React, { useState } from "react";
import { FlatList, Text, View } from "react-native";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { callAI } from "../../lib/ai";

type ChatMessage = { id: string; from: "user" | "sarah"; text: string };

export default function Assistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      from: "sarah",
      text: "Hi! I'm Sarah — your AI savings assistant. How can I help today?",
    },
  ]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = {
      id: String(Date.now()),
      from: "user",
      text: text.trim(),
    };
    setMessages((m) => [...m, userMsg]);
    setText("");
    setLoading(true);
    try {
      const reply = await callAI(text.trim());
      const sarahMsg: ChatMessage = {
        id: String(Date.now() + 1),
        from: "sarah",
        text: reply,
      };
      setMessages((m) => [...m, sarahMsg]);
    } catch (err) {
      setMessages((m) => [
        ...m,
        {
          id: String(Date.now() + 2),
          from: "sarah",
          text: "Sorry, I couldn't reach the AI. Try again later.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <FlatList
        data={messages}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View
            style={{
              marginVertical: 6,
              alignSelf: item.from === "user" ? "flex-end" : "flex-start",
              maxWidth: "80%",
            }}
          >
            <View
              style={{
                backgroundColor: item.from === "user" ? "#dbeafe" : "#eef2ff",
                padding: 10,
                borderRadius: 8,
              }}
            >
              <Text>{item.text}</Text>
            </View>
          </View>
        )}
      />

      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <Input
          placeholder="Ask Sarah..."
          value={text}
          onChangeText={setText}
          style={{ flex: 1 }}
        />
        <Button title={loading ? "..." : "Send"} onPress={send} />
      </View>
    </View>
  );
}
