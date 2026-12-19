
import {   StyleSheet, View } from "react-native";
import Box from "../../components/box"
  export default function MyApp() {

    return (
      <View  style = {styles.viewStyle} >

        <Box style = {{backgroundColor : "red"  }}></Box>
        <Box style = {{backgroundColor : "orange",flexShrink : 1 }}></Box>

      </View>
    );
  }
const styles = StyleSheet.create(
  {
    viewStyle : {
      flex : 1,
          width: 200,
          flexDirection : "row",
          alignItems : "flex-start",
          backgroundColor: "darkgray",
  }
  }
)