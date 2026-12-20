import {
  FlatList,
  Platform,
  SafeAreaView,
  SectionList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { storeData } from "../app/data";
export default function MyApp() {
  return (
    <SafeAreaView style={styles.viewStyle}>
     <SectionList sections={storeData}
     renderItem={({item})=> (
      <View style = {styles.card}>
        <Text style = {styles.text}>{item}</Text>
      </View>
     )}
     renderSectionHeader={({section}) =>(
      <View>
                <Text style = {styles.text}>{section.category}</Text>

      </View>
     )}
     
     >

     </SectionList>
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
  text: {
    ...Platform.select({
      ios: {
        color: "black",
        textAlign: "center",
      },
      android: {
        color: "black",
        textAlign: "center",
      },
    }),
  },
});
