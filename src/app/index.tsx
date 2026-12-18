import { ImageBackground } from "expo-image";
import { useState } from "react";
import { Button, Image, Modal, Pressable, Text, View } from "react-native";
import { blue, red } from "react-native-reanimated/lib/typescript/Colors";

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
        <Modal visible = {isOpen} 
        animationType="fade"
        
        >
        <Text>Take Care /n \n asdadads</Text>
        <Text>Take Care /n \n asdadads</Text>
        <Text>Take Care /n \n asdadads</Text>
        <Text>Take Care /n \n asdadads</Text>
        <Text>Take Care /n \n asdadads</Text>
        <Text>Take Care /n \n asdadads</Text>
        <Button title = "Okeys" onPress={()=> setIsOpen(false)}/>
      </Modal>
    </View>
  );
}
