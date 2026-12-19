
import {   SafeAreaView, StyleSheet, Text, View } from "react-native";
import Box from "../../components/box"
  export default function MyApp() {

    return (
       <SafeAreaView style = {styles.viewStyle}>
                  <Text style ={styles.text}>Welcome</Text>

       </SafeAreaView>
    );
  }
const styles = StyleSheet.create(
  {
    viewStyle : {
          flex : 1,
          backgroundColor: "orange",

  }  ,
    text : {
          
          color : "black",
          textAlign: "center",
  }
  }
)