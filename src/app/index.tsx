// import { View, Text } from "react-native";

// export default function App() {
//   return (
//     <View
//       style={{
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center"               (( IN LINE COMMENT USED BEFORE USING STYLES.TS))
//       }}
//     >
//       <Text style={{ fontSize: 24 }}>
//         ExpenseApp
//       </Text>

//       <Text>
//         Welcome to ExpenseApp!
//       </Text>
//     </View>
//   );
// }

// -----------------------------------------------------------------------------

// import { View, Text } from "react-native";
// import styles from "../styles/styles";

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>             (( CODE USED BEFORE USAGE OF HEADER.TSX))
//         ExpenseApp
//       </Text>

//       <Text style={styles.welcome}>
//         Welcome to ExpenseApp!
//       </Text>
//     </View>
//   );
// }

//-----------------------------------------------------------------------------


// import { View, Text } from "react-native";
// import Header from "../components/Header";
// import styles from "../styles/styles";

// export default function App() {
//   return (
//     <View style={styles.container}>         // (((USAGE OF HEADER IN INDEX.TSX))))
      
//       <Header /> 

//       <Text style={styles.welcome}>
//         Track your expenses easily
//       </Text>

//     </View>
//   );
// }

// (((USAGE OF HEADER IN INDEX.TSX))))

//-------------------------------------------------------------------------

// import { View, Text, Button } from "react-native";
// import Header from "../components/Header";
// import styles from "../styles/styles";

// export default function App() {

//   const handlePress = () => {
//     console.log("Expense Added!");
//   };

//   return (
//     <View style={styles.container}>
      
//       <Header />

//       <Text style={styles.welcome}>     //(( ADDING OF BUTTON OPTION IN THE HOMEPAGE))
//         Track your expenses easily
//       </Text>

//       <Button
//         title="Add Expense"
//         onPress={handlePress}
//       />

//     </View>
//   );
// }

//(( ADDING OF BUTTON OPTION IN THE HOMEPAGE))

//-------------------------------------------------------------------------------------

// import { View, Text, Button } from "react-native";
// import { useState } from "react";
// import Header from "../components/Header";
// import styles from "../styles/styles";

// export default function App() {

//   const [message, setMessage] = useState("No expense added");

//   const handlePress = () => {
//     setMessage("Expense added successfully!");
//   };

//   return (
//     <View style={styles.container}>
      
//        <Header />     ((((( THIS <Header/> will be changed to USE THE PROPS )))))

//       <Text style={styles.welcome}>     //((( USAGE OF STATE IN THE HOMEPAGE)))
//         {message}
//       </Text>

//       <Button
//         title="Add Expense"
//         onPress={handlePress}
//       />

//     </View>
//   );
// }

// //((( USAGE OF STATE IN THE HOMEPAGE)))

// //-------------------------------------------------------------------------------------


// import { View, Text, Button } from "react-native";
// import { useState } from "react";
// import Header from "../components/Header";
// import styles from "../styles/styles";

// export default function App() {

//   const [message, setMessage] = useState("No expense added");

//   const handlePress = () => {
//     setMessage("Expense added successfully!");
//   };

//   return (
//     <View style={styles.container}>
      
//        <Header title="ExpenseApp" />  

//       <Text style={styles.welcome}>     
//         {message}
//       </Text>

//       <Button
//         title="Add Expense"
//         onPress={handlePress}
//       />

//     </View>
//   );
// }

//((( USAGE OF STATE IN THE HOMEPAGE)))
//(((//((NEW LINE ADDED ( <Header title="ExpenseApp" />)TO MATCH WITH THE CHANGES IN Header.TSX FOR USAGE OFPROPS)))))

//-------------------------------------------------------------------------------------



import { Redirect } from "expo-router";

export default function App() {
  return <Redirect href="/auth/login" />;
}
