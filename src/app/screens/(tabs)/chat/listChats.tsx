
import { Image, StyleSheet, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import logoHeader from '../../../../assets/LOGO BRANCO_FUNDO A.E._HORIZONTAL_COM FUNDO_PNG.png';

export default function ListChats(){
    return(
          <SafeAreaProvider>
            <KeyboardAwareScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                enableOnAndroid={true}
                extraScrollHeight={50}
                keyboardShouldPersistTaps="handled"
            >
                <SafeAreaView>
                    <View style={estilos.conteiner}>
                        <Image
                            source={logoHeader}
                            style={estilos.imagem}
                        />
                    </View>
                </SafeAreaView>
            </KeyboardAwareScrollView>
        </SafeAreaProvider>

    );

}

const estilos = StyleSheet.create({

    conteiner: {
        flex: 1,
        margin: 25,
    },
    imagem: {
        height: '10%',
        width: '25%'
    }

});