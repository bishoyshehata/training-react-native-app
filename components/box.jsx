import { StyleSheet } from "react-native";
import { Text, View } from "react-native";

export default function Box({style}) {
  return (
    <View style={[styles.boxStyle, style]}>
      <Text>Test the styling</Text>
    </View>
  );
}

const styles = StyleSheet.create(
  {
boxStyle : {
    margin: 10,
    padding: 20,
    width: 200,
    height: 100,
  }
  },
);
