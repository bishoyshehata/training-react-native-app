import { ImageBackground } from "expo-image";
import { useState } from "react";
import { Button, Image, Modal, Pressable, StatusBar, Text, View } from "react-native";

export default function MyApp() {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "white",

        justifyContent: "center",
        alignItems: "center",
      }}
    >
<StatusBar barStyle="light-content" />
    </View>
  );
}
