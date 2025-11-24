import { Redirect } from "expo-router";
import { StyleSheet } from "react-native";

export default function Index() {
  return (
      <Redirect href="/login"/>
  );
}
const estilos = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    },
  });
