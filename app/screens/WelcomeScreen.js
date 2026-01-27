import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const WelcomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/logo.png")} // Make sure this exists
        style={styles.logo}
      />
      <Text style={styles.title}>LIFELINE</Text>
      <Text style={styles.tagline}>Your Disaster Safety Companion</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("LoginScreen")}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FF0000", // Red
    marginBottom: 10,
  },
  tagline: {
    fontSize: 16,
    color: "#FF0000",
    marginBottom: 30,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#FF0000",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
