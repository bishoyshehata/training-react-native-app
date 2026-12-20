import {
  FlatList,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { users } from "../app/data";
export default function MyApp() {
  return (
    <SafeAreaView style={styles.viewStyle}>
      <FlatList
        data={users}
        renderItem={({ item, index }) => {
        return(
             <View key={index} style={styles.card}>
                <Text>
                  {index + 1}- {item.name}
                </Text>
                <Text>{item.birthCountry}</Text>
              </View>
        )
        }}
        ItemSeparatorComponent={()=> <View style={{height : 20}} />}
        ListEmptyComponent={()=>(
          <View>
            <Text>Empty List</Text>
          </View>
        )}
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
  text: {
    ...Platform.select({
      ios: {
        color: "white",
        textAlign: "start",
      },
      android: {
        color: "black",
        textAlign: "center",
      },
    }),
  },
});
