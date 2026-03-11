import { View, Text, TextInput, Pressable, KeyboardAvoidingView } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import styles from "../../styles/styles";

export default function Login() {

  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (username === "admin" && password === "1234") {
     router.push("/dashboard" as any);
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <View style={styles.container}>

        <Text style={styles.title}>
          ExpenseApp Login
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Pressable style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
        </Pressable>
        {error !== "" && (
          <Text style={{ color: "red" }}>{error}</Text>
        )}

      </View>
    </KeyboardAvoidingView>
  );
}