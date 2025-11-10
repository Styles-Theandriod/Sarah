// components/ui/Input.tsx
import React from "react";
import { TextInput, TextInputProps, View } from "react-native";

export const Input: React.FC<TextInputProps> = (props) => {
  return (
    <View style={{ marginBottom: 10 }}>
      <TextInput
        {...props}
        style={[
          {
            borderWidth: 1,
            borderColor: "#e6eef8",
            paddingVertical: 10,
            paddingHorizontal: 12,
            borderRadius: 8,
            backgroundColor: "#fff",
          },
          props.style,
        ]}
      />
    </View>
  );
};
