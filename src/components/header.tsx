import { Link } from "expo-router";
import { Text, View, StyleSheet } from "react-native";
import { useSafeAreaInsets } from 'react-native-safe-area-context';

  
interface HeaderProps {
  title: string;
}

export default function Header({title}:HeaderProps){
    const insets = useSafeAreaInsets();

    return(
        
    )

}