import { ImageBackground } from "expo-image";
import { useState } from "react";
import { ActivityIndicator, Button, Image, Modal, Pressable, StatusBar, Text, View } from "react-native";

export default function MyApp() {
  const [isLoading, setIsLoading] = useState(true);
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "white",
      }}
    >
            <Button  title = "change indicator status"onPress={()=> setIsLoading(!isLoading)} />

      <ActivityIndicator
        size={"small"}
        color="red"
        animating = {isLoading}
        style={{
          flex: 1,
        }}
      ></ActivityIndicator>
    </View>
  );
}
