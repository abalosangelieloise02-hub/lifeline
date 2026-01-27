import { Link, useRouter } from "expo-router";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { useEffect } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const auth = getAuth();
  const router = useRouter();

  // Redirect if not logged in
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, user => {
      if (!user) router.push("/login");
    });
    return unsubscribe;
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/login");
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to LifeLine</Text>

      <Link href="/sos" style={styles.button}><Text style={styles.buttonText}>🆘 SOS</Text></Link>
      <Link href="/guide" style={styles.button}><Text style={styles.buttonText}>📘 Preparedness Guide</Text></Link>
      <Link href="/map" style={styles.button}><Text style={styles.buttonText}>🏫 Evacuation Map</Text></Link>

      <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', padding:20 },
  title: { fontSize:28, fontWeight:'bold', marginBottom:30 },
  button: { backgroundColor:'#F4D35E', width:'100%', padding:15, borderRadius:10, marginBottom:10 },
  buttonText: { textAlign:'center', fontWeight:'bold', fontSize:16 },
  logoutButton: { marginTop:20 },
  logoutText: { color:'#0B3C5D', fontWeight:'bold' }
});
