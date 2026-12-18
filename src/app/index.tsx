import { useState } from "react";
import { Alert, Button, View } from "react-native";

export default function MyApp() {
  const [isLoading, setIsLoading] = useState(true);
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
          Alert.alert(
            "Are you sure?",
            "you want to delete your account permanently.",
            [
              {
                text: "yes",
                onPress: () => Alert.alert("Your account deleted successfully"),
              },
              { text: "no" },
            ],
          )
        }
      />
    </View>
  );
}
