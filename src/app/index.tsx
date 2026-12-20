import { Platform, SafeAreaView, StyleSheet, Text, View } from "react-native";
export default function MyApp() {
  return (
    <SafeAreaView style={styles.viewStyle}>
      <View>
        <Text style={styles.text}>Welcome</Text>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  viewStyle: {
    flex: 1,
    backgroundColor: "orange",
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
