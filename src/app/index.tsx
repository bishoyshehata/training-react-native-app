
import {   View } from "react-native";
import Box from "../../components/box"
  export default function MyApp() {

    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "white",
          justifyContent: "center",
          alignItems : "center"
        }}
      >

        <Box style = {{backgroundColor : "red"}}></Box>
        <Box style = {{backgroundColor : "orange"}}></Box>
        <Box style = {{backgroundColor : "blue"}}></Box>
        <Box style = {{backgroundColor : "yellow"}}></Box>
        <Box style = {{backgroundColor : "black"}}></Box>
      </View>
    );
  }
