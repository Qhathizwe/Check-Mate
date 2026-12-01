import { Text, View, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Check-Mate</Text>
      <Text style={styles.welcome}>Welcome to your Check-Mate! User, making your shopping experience easier.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginLeft: 20,
    justifyContent: "center",
    marginBottom: 650,
    backgroundColor: "#f5f1f1",
  },
  logo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1ba4ce",
  },
  welcome: {
    fontSize: 16,
    color: "#333",
    marginTop: 10,
  },
});
