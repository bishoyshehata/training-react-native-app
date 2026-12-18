import { ImageBackground } from "expo-image";
import { Button, Image, Pressable, Text, View } from "react-native";
import { blue } from "react-native-reanimated/lib/typescript/Colors";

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
      <Button
        title="Sign In"
        color="red"
        onPress={() => console.log("clicked")}
        disabled={true}
      />
      <Pressable
        onPress={() => console.log("press")}
        onPressIn={() => console.log("onPressIn")}
        onPressMove={() => console.log("onPressMove")}
        onPressOut={() => console.log("onPressOut")}
        onLongPress={() => console.log("onLongPress")}
      >
        <Text>click here</Text>
      </Pressable>
    </View>
  );
}
