
import { Alert, Button, View } from "react-native";
import Welcome from "../../components/welcome_message";export default function MyApp() {
  
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "white",
        justifyContent: "center",
      }}
    >
      <Button
        title="Delete my account"
        onPress={() =>
          Alert.alert("Are you sure?", "You want to delete your account permanently.", [
            {
              text: "Yes",
              onPress: () =>
                Alert.alert("Your account deleted successfully"),
            },
            { text: "No" },
          ])
        }
      />

      <Welcome name="Bishoy" country="Alex" />
    </View>
  );
}
