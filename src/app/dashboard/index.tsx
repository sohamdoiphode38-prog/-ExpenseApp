import { View, Text, Pressable,TextInput } from "react-native";
import { useRouter } from "expo-router";
import styles from "../../styles/styles";
import Header from "../../components/Header";
import { useState } from "react";

// (((usestate is added to add the fature of using list of expenses)))

export default function Dashboard() {

  const router = useRouter();
  // (( WE HAVE TO ADD THIS 2 LINES BELOW ROUTER IT IS USED to stores list of expenses))
  const [expense, setExpense] = useState("");
  const [expenses, setExpenses] = useState<string[]>([]);

  const addExpense = () => {
    if (expense.trim() !== "") {
      setExpenses([...expenses, expense]);
      setExpense("");
    }
  };
  // (( ADITTION OF EXPENSE FUNCTION AND TEXT INPUT))

  return (
    <View style={styles.container}>

      <Header title="Dashboard" />

      <Text style={styles.welcome}>
        Welcome to ExpenseApp!
      </Text>

      <Text style={{ marginTop:20, fontSize:16 }}>
        Start tracking your daily expenses easily.
      </Text>
      <TextInput
       style={styles.input}
       placeholder="Enter expense (e.g. Food - ₹200)"
       value={expense}
       onChangeText={setExpense}
        />



<Pressable style={styles.button} onPress={addExpense}>
  <Text style={styles.buttonText}>Add Expense</Text>
</Pressable>

<Text style={{ marginTop: 30, fontSize: 18, fontWeight: "bold" }}>
  Expenses
</Text>

{expenses.map((item, index) => (
  <Text key={index} style={{ marginTop: 10, fontSize: 16 }}>
    • {item}
  </Text>
))}


      

      <Pressable
        style={[styles.button,{marginTop:30}]}
        onPress={() => router.push("/auth/login" as any)}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </Pressable>

    </View>
  );
}