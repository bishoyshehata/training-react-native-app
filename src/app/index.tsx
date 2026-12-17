import { ImageBackground } from "expo-image";
import { Image, Text, View } from "react-native";

export default function MyApp() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "white",

        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text
        style={{
          color: "black",
        }}
      >
        first app
      </Text>
      <Image
        source={require("@/assets/images/icon.png")}
        style={{
          width: 100,
          height: 100,
          justifyContent: "center",
          alignItems: "center",
        }}
      ></Image>
      <ImageBackground
        source={require("@/assets/images/icon.png")}
        style={{
          width: 100,
          height: 100,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "black",
          }}
        >
          first app
        </Text>
      </ImageBackground>
    </View>
  );
}
