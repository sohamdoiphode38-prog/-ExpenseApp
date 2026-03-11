import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

 container:{
  flex:1,
  justifyContent:"center",
  alignItems:"center",
  padding:20
 },

 title:{
  fontSize:24,
  fontWeight:"bold"
 },

 welcome:{
  fontSize:18,
  marginTop:10
 },

 input:{
  borderWidth:1,
  borderColor:"#ccc",
  padding:12,
  width:"100%",
  borderRadius:8,
  marginBottom:12,
  backgroundColor:"white"
 },

 button:{
  backgroundColor:"#4CAF50",
  padding:12,
  borderRadius:8,
  width:"100%",
  alignItems:"center",
  marginTop:10
 },

 buttonText:{
  color:"white",
  fontSize:16,
  fontWeight:"bold"
 }

});

export default styles;