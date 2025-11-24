import {Pressable, PressableProps, Text, ViewStyle} from "react-native";

export default function Button ({ children, style, ...props }: PressableProps){
    return (
        <Pressable
            style={({ pressed }) => [
            style,
            pressed && { opacity: 0.8} // efeito ao pressionar
            ]}
        {...props}
        >
        {typeof children === "string" ? (
            <Text style={{textAlign:'center', fontWeight:"500", color:'#f6f6f6f6'}}>
                {children}
            </Text>
        ) : (
            children
        )}    
        </Pressable>
    );

}