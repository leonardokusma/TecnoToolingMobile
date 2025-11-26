
import AntDesign from '@expo/vector-icons/AntDesign';
import Fontisto from '@expo/vector-icons/Fontisto';
import { router } from "expo-router";
import { useState } from "react";
import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import logo from '../assets/01.png';
import Button from '../components/Button';

export default function Cadastro() {
    const api = 'http://192.168.0.103:3001/users';


    const [InputEmail, setInputEmail] = useState('');
    const [InputSenha, setInputSenha] = useState('');
    const [InputConfirmaSenha, SetInputConfirmaSenha] = useState('');
    const [InputMatricula, SetInputMatricula] = useState('');
    const [InputNome, SetInputNome] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const cargo = 1;
    const setor = 1;


    async function handleLCadastro() {
        // Limpa estados anteriores
        setErrorMessage('');

        if (!InputEmail || !InputSenha) {
            setErrorMessage('Por favor, preencha todos os campos.');
            return;
        }
        if (InputSenha.length < 8) {
            setErrorMessage('Senha deve ser maior que 8 caracteres.');
        }

        try {
            const response = await fetch(api, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    nome: InputNome,
                    email: InputEmail, // ou username, dependendo do seu backend
                    password: InputSenha,
                    confirm_password: InputConfirmaSenha,
                    matricula: parseInt(InputMatricula),
                    idDepartamento: setor,
                    idCargo: cargo
                }),
            });

            const data = await response.json();
            
            if (response.ok) {

                router.replace('/login');
            } else {
                // 3. Falha: A API retornou erro (ex: 401 ou 400)
                setErrorMessage('Dados Inválidos!');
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
                extraScrollHeight={70}
                keyboardShouldPersistTaps="handled">
                <SafeAreaView style={estilos.ScreenCo}>
                    <View style={estilos.conteiner}>
                        <Image source={logo}
                            style={estilos.Imagem}
                        />
                        <View style={estilos.conteinerInputs}>

                            {errorMessage ? <Text style={estilos.Erro}> {errorMessage} </Text> : null}

                            <Text style={estilos.text}>Nome</Text>
                            <View style={estilos.inputs}>
                                <Fontisto name="person" size={20} color="gray" style={estilos.icone} />
                                <TextInput
                                    placeholder='Digite seu Email'
                                    style={{ flex: 1 }}
                                    value={InputNome}
                                    onChangeText={SetInputNome}
                                />
                            </View>

                            <Text style={estilos.text}>Email</Text>
                            <View style={estilos.inputs}>
                                <Fontisto name="email" size={20} color="gray" style={estilos.icone} />
                                <TextInput
                                    placeholder='Digite seu Email'
                                    style={{ flex: 1 }}
                                    value={InputEmail}
                                    onChangeText={setInputEmail}
                                />
                            </View>

                            <Text style={estilos.text}>Senha</Text>
                            <View style={estilos.inputs}>
                                <AntDesign name="lock" size={20} color="gray" style={estilos.icone} />
                                <TextInput
                                    placeholder='Digite uma senha'
                                    style={{ flex: 1 }}
                                    value={InputSenha}
                                    onChangeText={setInputSenha}
                                />
                            </View>

                            <Text style={estilos.text}>Confime sua senha</Text>
                            <View style={estilos.inputs}>
                                <AntDesign name="lock" size={20} color="gray" style={estilos.icone} />
                                <TextInput
                                    placeholder='Confirme a sua senha'
                                    style={{ flex: 1 }}
                                    value={InputConfirmaSenha}
                                    onChangeText={SetInputConfirmaSenha}
                                />
                            </View>

                            <Text style={estilos.text}>Matricula</Text>
                            <View style={estilos.inputs}>
                                <AntDesign name="credit-card" size={20} color="gray" style={estilos.icone} />
                                <TextInput
                                    placeholder='Digite sua matricula'
                                    style={{ flex: 1 }}
                                    value={InputMatricula}
                                    onChangeText={SetInputMatricula}
                                />
                            </View>


                        </View>
                        <Button style={estilos.button}
                            onPress={handleLCadastro}>
                            Cadastrar
                        </Button>
                    </View>

                </SafeAreaView>
            </KeyboardAwareScrollView>
        </SafeAreaProvider>

    )
};

const estilos = StyleSheet.create({
    ScreenCo: {
        flex: 1,
        backgroundColor: '#f6f6f6f6'
    },
    Imagem: {
        height: 150,
        width: 200,
        marginBottom: '10%',
        marginTop: '10%'
    },
    conteiner: {
        alignItems: 'center',
        margin: 25,
        flex: 1
    },
    inputs: {
        flexDirection: 'row',
        borderWidth: 0.5,
        height: 50,
        borderRadius: 15,
        alignItems: 'center',
        marginBottom: '5%'
    },
    icone: {
        margin: 10,
        height: 25,
        width: 25

    },
    conteinerInputs: {
        alignItems: 'flex-start',
        flex: 1
    },
    text: {
        marginLeft: 10,
        fontWeight: 500,
        color: 'black'
    },
    button: {
        height: 50,
        width: '100%',
        borderRadius: 15,
        backgroundColor: '#185579',
        justifyContent: 'center',
        marginBottom: '20%',
    },
    Erro: {
        color: 'red',
        fontWeight: 700,
        marginTop: 5,
        textAlign: 'center'
    }
})