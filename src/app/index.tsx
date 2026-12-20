import {
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
export default function MyApp() {
  const users = [
    {
      name: "Omar",
      birthCountry: "Egypt",
    },
    {
      name: "Ahmed",
      birthCountry: "Saudi Arabia",
    },
    {
      name: "John",
      birthCountry: "United States",
    },
    {
      name: "Sara",
      birthCountry: "Canada",
    },
    {
      name: "Mariam",
      birthCountry: "Alexandria",
    },
    {
      name: "Youssef",
      birthCountry: "Germany",
    },
    {
      name: "Nour",
      birthCountry: "France",
    },
    {
      name: "Adam",
      birthCountry: "Australia",
    },
    {
      name: "Laila",
      birthCountry: "Italy",
    },
    {
      name: "Karim",
      birthCountry: "Japan",
    },
    {
      name: "Mariam",
      birthCountry: "Alexandria",
    },
    {
      name: "Youssef",
      birthCountry: "Germany",
    },
    {
      name: "Nour",
      birthCountry: "France",
    },
    {
      name: "Adam",
      birthCountry: "Australia",
    },
    {
      name: "Laila",
      birthCountry: "Italy",
    },
    {
      name: "Karim",
      birthCountry: "Japan",
    },
  ];

  return (
    <SafeAreaView style={styles.viewStyle}>
      <ScrollView>
        {users.map((user, index) => (
          <View key={index} style={styles.card}>
            <Text>
              {index + 1}- {user.name}
            </Text>
          </View>
        ))}
      </ScrollView>
      <View></View>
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
