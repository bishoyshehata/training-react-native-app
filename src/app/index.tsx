
  import { Color } from "expo-router";
import { StyleSheet, Text ,  View } from "react-native";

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

      <View style={boxStyle.boxStyle}>
          <Text >Checking notes</Text>


      </View>
      </View>
    );
  }

  const boxStyle = StyleSheet.create(
    
    {
  boxStyle : { backgroundColor : "pink",
                width : 200,
                height : 200,
              alignItems : "center", 
              justifyContent : "center",
              borderRadius : 20,
               shadowColor : "red",
               shadowOpacity : 1 , 
                shadowOffset : {
                  width : 10, height : 10
                },
                shadowRadius : 10,
                 
 
              }
  }

)