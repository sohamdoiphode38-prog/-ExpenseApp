// import { Text } from "react-native";
// import styles from "../styles/styles";

// export default function Header() {
//   return (
//     <Text style={styles.title}>       //((( BEFORE USAGE OF PROPS)))
//       ExpenseApp
//     </Text>
//   );

//-----------------------------------------------------------------------------------

import { Text } from "react-native";
import styles from "../styles/styles";

export default function Header({ title }: { title: string }) {
  return (
    <Text style={styles.title}>                                 
      {title}
    </Text>
  );
}

 //(((USAGE OF PROPS)))