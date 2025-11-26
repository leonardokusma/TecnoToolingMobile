import { Ionicons } from '@expo/vector-icons'; // 2. Importação de Ícones
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as DocumentPicker from 'expo-document-picker'; // 1. Importação do Picker
import React, { useState } from 'react';
import {
    Alert,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../../../components/Button';


import logoHeader from '../../../../assets/LOGO COR HORIZONTAL_SEM FUNDO_PNG.png';

export default function Upload() {
    // Endpoints
    const chatApi = 'http://192.168.0.103:3001/chat/ask';
    const uploadApi = 'http://192.168.0.103:3001/documents/upload'; // 3. Rota de Upload (Ajuste conforme seu backend)

    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    // 4. Novos estados para o arquivo
    const [selectedFile, setSelectedFile] = useState(null); 
    const [isUploading, setIsUploading] = useState(false);

    const [messages, setMessages] = useState([
        { id: 1, text: 'Olá! Como posso ajudar?', isMinha: false },
    ]);

    // --- FUNÇÃO 1: Selecionar PDF ---
    const pickDocument = async () => {
        try {
            const result = await DocumentPicker.getDocumentAsync({
                type: 'application/pdf', // Apenas PDF
                copyToCacheDirectory: true,
            });

            if (!result.canceled) {
                setSelectedFile(result.assets[0]);
            }
        } catch (err) {
            console.log('Erro ao selecionar:', err);
        }
    };

    // --- FUNÇÃO 2: Limpar seleção ---
    const clearSelection = () => {
        setSelectedFile(null);
    };

    // --- FUNÇÃO 3: Enviar Mensagem (Texto) ou Arquivo ---
    const handleSend = async () => {
        // Cenário A: Envio de Arquivo
        if (selectedFile) {
            await handleUploadFile();
            return;
        }

        // Cenário B: Envio de Texto
        if (inputText.trim() === '') return;

        const userMessageText = inputText;
        const newUserMessage = {
            id: Date.now(),
            text: userMessageText,
            isMinha: true,
        };

        setMessages(prev => [...prev, newUserMessage]);
        setInputText('');
        setIsLoading(true);

        try {
            const token = await AsyncStorage.getItem('userToken');
            const response = await fetch(chatApi, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({ pergunta: userMessageText }),
            });

            const data = await response.json();

            if (response.ok) {
                const botResponse = {
                    id: Date.now() + 1,
                    text: data.resposta || "Recebi, mas sem resposta de texto.",
                    isMinha: false,
                };
                setMessages(prev => [...prev, botResponse]);
            } else {
                Alert.alert("Erro", "O servidor retornou um erro.");
            }
        } catch (error) {
            console.error(error);
            Alert.alert("Erro", "Falha na conexão.");
        } finally {
            setIsLoading(false);
        }
    };

    // --- FUNÇÃO 4: Lógica de Upload ---
    const handleUploadFile = async () => {
        setIsUploading(true);
        
        // Adiciona mensagem visual de "Enviando arquivo..."
        const tempId = Date.now();
        setMessages(prev => [...prev, { 
            id: tempId, 
            text: `📁 Enviando: ${selectedFile.name}...`, 
            isMinha: true 
        }]);

        const formData = new FormData();
        formData.append('file', {
            uri: selectedFile.uri,
            name: selectedFile.name,
            type: 'application/pdf',
        });

        try {
            const token = await AsyncStorage.getItem('userToken');
            const response = await fetch(uploadApi, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`,
                    // O fetch gera o Content-Type multipart/form-data automaticamente
                },
            });

            const data = await response.json();

            if (response.ok) {
                // Atualiza a interface confirmando o envio
                setMessages(prev => [...prev, { 
                    id: Date.now() + 1, 
                    text: "✅ Arquivo recebido com sucesso!", 
                    isMinha: false 
                }]);
                setSelectedFile(null); // Limpa o arquivo selecionado
            } else {
                Alert.alert("Erro", "Falha no upload do arquivo.");
            }
        } catch (error) {
            console.error(error);
            Alert.alert("Erro", "Falha na conexão de upload.");
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <SafeAreaProvider>
            <KeyboardAwareScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                enableOnAndroid={true}
                extraScrollHeight={70}
                keyboardShouldPersistTaps="handled">

                <SafeAreaView style={estilos.safeArea}>

                    {/* 1. HEADER */}
                    <View style={estilos.headerContainer}>
                        <Image source={logoHeader} style={estilos.imagem} resizeMode="contain" />
                    </View>

                    {/* 2. LISTA DE MENSAGENS (Simples visualização) */}
                    

                    {/* 3. INPUT AREA & PREVIEW DO ARQUIVO */}
                    <View style={estilos.footerContainer}>
                        
                        {/* Preview do arquivo selecionado */}
                        {selectedFile && (
                            <View style={estilos.filePreview}>
                                <Ionicons name="document-text" size={20} color="#666" />
                                <Text style={estilos.fileName} numberOfLines={1}>
                                    {selectedFile.name}
                                </Text>
                                <TouchableOpacity onPress={clearSelection}>
                                    <Ionicons name="close-circle" size={24} color="#FF5252" />
                                </TouchableOpacity>
                            </View>
                        )}

                        <View style={estilos.inputRow}>
                            {/* Botão de Anexo */}


                             <View style={estilos.Anexar}>
                                <TouchableOpacity onPress={pickDocument}
                                disabled={isUploading || isLoading}
                                style={estilos.TouchAnexar}
                                >
                                <Ionicons name="attach" size={30} color="#666" />
                                <Text>
                                    Clique aqui para anexar.
                                </Text>                                
                                </TouchableOpacity>
                            </View>
                            

                        <Button style={estilos.button}
                        onPress={handleSend}
                        >
                            Enviar
                        </Button>
                        </View>
                    </View>

                </SafeAreaView>
            </KeyboardAwareScrollView>
        </SafeAreaProvider>
    );
}

const estilos = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    headerContainer: {
        width: '100%',
        height: 80,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 5,
        backgroundColor: '#fff',
    },
    imagem: {
        height: '80%',
        width: '80%',
    },
    // Estilos do Chat
    chatContainer: {
        flex: 1,
        padding: 15,
    },
    button: {
        height: 50,
        width: '70%',
        borderRadius: 15,
        backgroundColor: '#185579',
        justifyContent: 'center',
        marginBottom: 30,
    },
    
    footerContainer: {
        padding: 10,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        justifyContent:'center',
        height:'100%'
    },
    filePreview: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#e3f2fd',
        padding: 8,
        borderRadius: 8,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#90caf9',
    },
    Anexar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#e3f2fd',
        padding: 8,
        borderRadius: 8,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#6297c2ff',
        width:'70%'
    },
    TouchAnexar:{
        flexDirection: 'row',
         alignItems: 'center', 
         justifyContent: 'center', 
        width: '100%'
    },
    fileName: {
        flex: 1,
        marginLeft: 8,
        color: '#1565c0',
        fontWeight: '500',
    },
    inputRow: {
        flexDirection: 'column',
        alignItems: 'center',
    },
    attachButton: {
        padding: 10,
        marginRight: 5,
    },
    sendButton: {
        backgroundColor: '#1135d6',
        borderRadius: 25,
        width: 50,
        height: 50,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 10,
    },
    disabledButton: {
        backgroundColor: '#a0a0a0',
    }
});