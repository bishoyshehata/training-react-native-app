
import {   StyleSheet, View } from "react-native";
import Box from "../../components/box"
  export default function MyApp() {

    return (
      <View  style = {styles.viewStyle} >

        <Box style = {{backgroundColor : "red"  }}></Box>
        <Box style = {{backgroundColor : "orange" }}></Box>
        <Box style = {{backgroundColor : "blue" }}></Box>
        <Box style = {{backgroundColor : "black"}}></Box>
        <Box style = {{backgroundColor : "blue" }}></Box>
        <Box style = {{backgroundColor : "black" }}></Box>
      </View>
    );
  }
const styles = StyleSheet.create(
  {
    viewStyle : {
          height: 300,

          flexWrap : "wrap",
          backgroundColor: "darkgray",
  }
  }
)