// email,nome, matricula, emailcarf
//senha
//cargo,departamento.
import AntDesign from '@expo/vector-icons/AntDesign';
import Fontisto from '@expo/vector-icons/Fontisto';
import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import logo from '../assets/01.png';
import Button from '../components/Button';

export default function Cadastro() {

    return (
        <SafeAreaProvider>
            <KeyboardAwareScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                enableOnAndroid={true}
                extraScrollHeight={50}
                keyboardShouldPersistTaps="handled">
                <SafeAreaView style={estilos.ScreenCo}>
                    <View style={estilos.conteiner}>
                        <Image source={logo}
                            style={estilos.Imagem}
                        />
                        <View style={estilos.conteinerInputs}>
                            <Text style={estilos.text}>Email</Text>
                            <View style={estilos.inputs}>
                                <Fontisto name="email" size={20} color="gray" style={estilos.icone} />
                                <TextInput
                                    placeholder='Digite seu Email'
                                    style={{ flex: 1 }}
                                />
                            </View>

                            <Text style={estilos.text}>Senha</Text>
                            <View style={estilos.inputs}>
                                <AntDesign name="lock" size={20} color="gray" style={estilos.icone} />
                                <TextInput
                                    placeholder='Digite uma senha'
                                    style={{ flex: 1 }}
                                />
                            </View>

                            <Text style={estilos.text}>Confime sua senha</Text>
                            <View style={estilos.inputs}>
                                <AntDesign name="lock" size={20} color="gray" style={estilos.icone} />
                                <TextInput
                                    placeholder='confirme a sua senha'
                                    style={{ flex: 1 }}
                                />
                            </View>

                            <Text style={estilos.text}>Matricula</Text>
                            <View style={estilos.inputs}>
                                <AntDesign name="credit-card" size={20} color="gray" style={estilos.icone} />
                                <TextInput
                                    placeholder='Digite sua matricula'
                                    style={{ flex: 1 }}
                                />
                            </View>


                        </View>
                        <Button style={estilos.button}>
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
})