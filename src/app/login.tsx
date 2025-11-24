import AntDesign from '@expo/vector-icons/AntDesign';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Link, router } from "expo-router";
import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import logo from '../assets/01.png';
import Button from '../components/Button';


export default function Login() {
    const [viewPass, setViewPass]= useState(true);
    function onView(){
    setViewPass(!viewPass)
    }
    return (
        <SafeAreaProvider>
            <KeyboardAwareScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                enableOnAndroid={true}
                extraScrollHeight={50}
                keyboardShouldPersistTaps="handled"
            >
                <SafeAreaView style={estilos.ScreenCo}>
                    <View style={estilos.container}>
                        <Image source={logo} style={estilos.imagem} />

                        <View style={estilos.Inputs}>
                            <Ionicons name="person" size={20} color="gray" style={estilos.icone} />
                            <TextInput
                                placeholder="Entrar com email"
                                style={{ flex: 1 }}
                            />
                        </View>

                        <View style={estilos.Inputs}>
                            <AntDesign name="lock" size={20} color="gray" style={estilos.icone} />
                            <TextInput
                                placeholder="Senha"
                                style={{ flex: 1 }}
                                secureTextEntry={viewPass}
                            />
                            <Pressable onPress={onView}>
                                {viewPass === false && <AntDesign name="eye" size={20} color="gray" style={estilos.icone} />}
                                {viewPass === true && <AntDesign name="eye-invisible" size={20} color="gray" style={estilos.icone} />}
                            </Pressable>
                        </View>

                        <Button style={estilos.button}
                        onPress={() => router.replace('/screens/chat/chat')}>
                            Entrar
                        </Button>
                        <View style={estilos.cadastre}>
                            <Text style={estilos.texto}>Ainda não possui uma conta?</Text>
                            <Link href="/cadastro" style={estilos.texto}>Cadastre</Link>
                        </View>
                        
                    </View>
                </SafeAreaView>
            </KeyboardAwareScrollView>
        </SafeAreaProvider>
    );
}

const estilos = StyleSheet.create({
    ScreenCo: {
        flex: 1
    },
    container: {
        flex: 1,
        alignItems: 'center',
        margin: 25,
        backgroundColor: '#f6f6f680'
    },
    icone: {
        margin: 10,
        height: 25,
        width: 25
    },
    Inputs: {
        flexDirection: 'row',
        borderWidth: 0.5,
        height: 50,
        borderRadius: 15,
        alignItems: 'center',
        marginBottom: '5%'
    },
    imagem: {
        height: 220,
        width: 300,
        marginBottom: '30%',
        marginTop: '10%'
    },
    button: {
        height: 50,
        width: '100%',
        borderRadius: 15,
        backgroundColor: '#185579',
        justifyContent: 'center',
        marginBottom: 30,
    },
    cadastre: {
        flexDirection: 'row',
        alignItems:'center',
        marginTop:0
    },
    texto:{
        color:'gray',
        fontWeight:500,
        paddingLeft:5
    }
});
