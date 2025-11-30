import React from "react";
import { View, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function PopupPost({ visible, data, closePopup }) {
  if (!visible) return null;

  return (
    <View>
      <TouchableOpacity
        onPress={closePopup}
        style={{ position: "absolute", top: 40, right: 20 }}
      >
        <Ionicons name="close-circle" size={40} color="#fff" />
      </TouchableOpacity>

      <Image
        source={{ uri: data?.largeImageURL }}
        style={{ width: "90%", height: "70%", borderRadius: 12 }}
        resizeMode="contain"
      />
    </View>
  );
}
