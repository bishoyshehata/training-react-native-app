import { View , Text} from "react-native";

export function Welcome ({name , country}){
    return (
       <View>
         <Text>My name is {name}</Text>
        <Text>My country is {country}</Text>
       </View>
    )

}

export default  Welcome;