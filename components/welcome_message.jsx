import { View , Text, StyleSheet} from "react-native";

export function Welcome ({name , country}){
    return (
       <View>
         <Text style = {styles.text} >My name is {name}</Text>
        <Text >My country is {country}</Text>
       </View>
    )

}
const styles = StyleSheet.create({
    text : {
        fontSize : 20,
        fontWeight : "condensed",
        color : "red"
    }
})
export default  Welcome;