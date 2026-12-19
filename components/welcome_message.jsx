import { View, Text, StyleSheet } from "react-native";

export function Welcome({ name, country }) {
  return (
    <View>
      <Text style={[styles.text , styles.textName]}>My name is {name}</Text>
      <Text style={styles.textCountry}>My country is {country}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  text: { fontSize: 20, fontWeighthand: "condensed" },
  textName: {
    color: "red",
  },
  textCountry: {
    color: "blue",
  },
});
export default Welcome;
