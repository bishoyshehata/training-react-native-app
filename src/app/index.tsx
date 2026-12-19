
import {   StyleSheet, View } from "react-native";
import Box from "../../components/box"
  export default function MyApp() {

    return (
      <View  style = {styles.viewStyle} >

        <Box style = {{backgroundColor : "red" , alignSelf : "flex-start" }}></Box>
        <Box style = {{backgroundColor : "orange", alignSelf : "flex-end" }}></Box>
        <Box style = {{backgroundColor : "blue", alignSelf : "center" }}></Box>
        <Box style = {{backgroundColor : "black", alignSelf : "stretch" }}></Box>
        <Box style = {{backgroundColor : "blue", alignSelf : "center" }}></Box>
        <Box style = {{backgroundColor : "black", alignSelf : "stretch" }}></Box>
      </View>
    );
  }
const styles = StyleSheet.create(
  {
    viewStyle : {
          flex: 1,
          
          backgroundColor: "white",
          justifyContent: "space-between",
  }
  }
)