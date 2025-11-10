// components/ui/Button.tsx
import React from "react";
import { TouchableOpacity, Text, ViewStyle, TextStyle } from "react-native";

type Props = {
  title: string;
  onPress?: () => void;
  variant?: "primary" | "ghost";
  style?: ViewStyle;
  textStyle?: TextStyle;
};

export const Button: React.FC<Props> = ({ title, onPress, variant = "primary", style, textStyle }) => {
  const containerStyle: ViewStyle = {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: variant === "primary" ? "#2563eb" : "transparent",
    borderWidth: variant === "ghost" ? 1 : 0,
    borderColor: variant === "ghost" ? "#c7d2fe" : "transparent",
  };
  const labelStyle: TextStyle = {
    color: variant === "primary" ? "#fff" : "#0f172a",
    fontWeight: "600",
  };

  return (
    <TouchableOpacity onPress={onPress} style={[containerStyle, style]}>
      <Text style={[labelStyle, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};
