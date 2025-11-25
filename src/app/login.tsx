import AntDesign from '@expo/vector-icons/AntDesign';
import Ionicons from '@expo/vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Link, router } from "expo-router";
import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import logo from '../assets/01.png';
import Button from '../components/Button';


export default function Login() {
    const [viewPass, setViewPass] = useState(true);
    function onView() {
        setViewPass(!viewPass)
    }
    const [InputEmail, setInputEmail] = useState('');
    const [InputSenha, setInputSenha] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const api = 'http://192.168.0.103:3001/auth';

    async function handleLogin() {
        // Limpa estados anteriores
        setErrorMessage('');

        if (!InputEmail || !InputSenha) {
            setErrorMessage('Por favor, preencha todos os campos.');
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(api, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: InputEmail, // ou username, dependendo do seu backend
                    password: InputSenha,
                }),
            });
            console.log(response);
            const data = await response.json();
            console.log(data);
            if (response.ok) {
                // 1. Sucesso: Salvar o token (se sua API retornar um)
                if (data.token) {
                    await AsyncStorage.setItem('userToken', data.token);
                }

                // 2. Redirecionar: Usamos replace para o usuário não voltar ao login com o botão "voltar"
                // Ajuste o caminho '/(tabs)/home' para a rota da sua tela inicial
                router.replace('/screens/(tabs)/chat/chat');
            } else {
                // 3. Falha: A API retornou erro (ex: 401 ou 400)
                setErrorMessage('Credenciais inválidas. Tente novamente.');
            }

        } catch (error) {
            console.error(error);
            setErrorMessage('Erro de conexão. Verifique se o servidor está rodando.');
        } finally {
            setLoading(false);
        }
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

                        {errorMessage ? <Text style={estilos.Erro}> {errorMessage} </Text> : null}

                        <View style={estilos.Inputs}>
                            <Ionicons name="person" size={20} color="gray" style={estilos.icone} />
                            <TextInput
                                placeholder="Entrar com email"
                                style={{ flex: 1 }}
                                value={InputEmail}
                                onChangeText={setInputEmail}
                            />
                        </View>

                        <View style={estilos.Inputs}>
                            <AntDesign name="lock" size={20} color="gray" style={estilos.icone} />
                            <TextInput
                                placeholder="Senha"
                                style={{ flex: 1 }}
                                value={InputSenha}
                                onChangeText={setInputSenha}
                                secureTextEntry={viewPass}
                            />
                            <Pressable onPress={onView}>
                                {viewPass === false && <AntDesign name="eye" size={20} color="gray" style={estilos.icone} />}
                                {viewPass === true && <AntDesign name="eye-invisible" size={20} color="gray" style={estilos.icone} />}
                            </Pressable>
                        </View>

                        <Button style={estilos.button}
                            onPress={handleLogin}>
                            Entrar
                        </Button>
                        <View style={estilos.cadastre}>
                            <Text style={estilos.texto}>Ainda não possui uma conta?</Text>
                            <Link href="/cadastro" style={estilos.texto}>Cadastre-se</Link>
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
        alignItems: 'center',
        marginTop: 0
    },
    texto: {
        color: 'gray',
        fontWeight: 500,
        paddingLeft: 5
    },
    Erro: {
        color: 'red',
        fontWeight: 700,
        marginTop: 5
    }
});
