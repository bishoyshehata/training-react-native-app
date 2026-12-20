import { useEffect, useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Switch,
  TextInput,
} from "react-native";
export default function MyApp() {

  const [isopen , setisopen] = useState(false)

  useEffect(()=>{
        console.log(isopen)

  },[isopen])
  return (
    <SafeAreaView style={styles.viewStyle}>
      <Switch
       value = {isopen} 
       onValueChange={setisopen}
       trackColor={{true : "blue" , false : "red"}}
       ios_backgroundColor={"red"}
       />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  viewStyle: {
    flex: 1,
    backgroundColor: "white",
  },
  card: {
    backgroundColor: "pink",
    justifyContent: "center",
    height: 50,
    borderRadius: 10,
    margin: 10,
    padding: 10,
  },
  inputText:{
    margin : 10 ,
    minHeight : 80 , 
    borderWidth : 1,
    borderRadius : 10 ,
    padding : 10
  },
  text: {

  },
});
