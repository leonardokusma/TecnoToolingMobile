import { Feather } from '@expo/vector-icons'; // Para o ícone de enviar
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState } from 'react';

import {
    Alert,
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import logoHeader from '../../../../assets/LOGO COR HORIZONTAL_SEM FUNDO_PNG.png';

export default function Chat() {
    // Estado para armazenar o texto que está sendo digitado
    const api =  'http://192.168.0.103:3001/chat/ask'

    
    // Estado com algumas mensagens de exemplo
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false); // Novo estado para controlar o carregamento
    
    const [messages, setMessages] = useState([
        { id: 1, text: 'Olá! Como posso ajudar?', isMinha: false },
    ]);

    // Função para enviar mensagem
    const handleSend = async () => {
        if (inputText.trim() === '') return;

        // 1. Adiciona IMEDIATAMENTE a mensagem do usuário na tela (UX otimista)
        const userMessageText = inputText;
        const newUserMessage = {
            id: Date.now(), // Usa timestamp para ID único
            text: userMessageText,
            isMinha: true,
        };

        setMessages(prevMessages => [...prevMessages, newUserMessage]);
        setInputText(''); // Limpa o input
        setIsLoading(true); // Ativa o loading

        try {
            // 2. Envia para a API
            const token = await AsyncStorage.getItem('userToken');
            const response = await fetch(api, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                // ATENÇÃO: Verifique se seu backend espera "question", "message" ou "prompt"
                body: JSON.stringify({
                    pergunta: userMessageText 
                }),
            });

            const data = await response.json();

            if (response.ok) {
                // 3. Adiciona a resposta da IA na tela
                // ATENÇÃO: Verifique se seu backend devolve "answer", "reply", "text", etc.
                const botResponse = {
                    id: Date.now() + 1,
                    text: data.resposta || "Recebi, mas não veio texto na resposta.", 
                    isMinha: false,
                };
                setMessages(prevMessages => [...prevMessages, botResponse]);
            } else {
                Alert.alert("Erro", "O servidor retornou um erro.");
                console.log("Erro API:", data);
            }

        } catch (error) {
            console.error(error);
            Alert.alert("Erro", "Falha na conexão com o chat.");
            
            // Opcional: Remover a mensagem do usuário se falhar, ou mostrar um ícone de erro nela
        } finally {
            setIsLoading(false); // Desativa o loading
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
                    <Image
                        source={logoHeader}
                        style={estilos.imagem}
                        resizeMode="contain"
                    />
                </View>

                {/* 2. ÁREA DE MENSAGENS */}
                <View style={estilos.messagesContainer}>
                    {messages.map((msg, index) => (
                        <View 
                            key={index} 
                            style={[
                                estilos.bubble, 
                                msg.isMinha ? estilos.bubbleMinha : estilos.bubbleOutro
                            ]}
                        >
                            <Text style={msg.isMinha ? estilos.textMinha : estilos.textOutro}>
                                {msg.text}
                            </Text>
                        </View>
                    ))}
                </View>

                {/* 3. INPUT AREA */}
                <View style={estilos.inputContainer}>
                    <TextInput
                        style={estilos.input}
                        placeholder="Digite sua mensagem..."
                        value={inputText}
                        onChangeText={setInputText}
                        multiline
                    />
                    <TouchableOpacity style={estilos.sendButton} onPress={handleSend}>
                        <Feather name="send" size={24} color="#fff" />
                    </TouchableOpacity>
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
    scrollContainer: {
        flexGrow: 1,
        justifyContent: 'space-between' // Garante que o Header fique no topo e Input embaixo
    },

    // --- Header ---
    headerContainer: {
        width: '100%',
        height: 80, // Altura fixa é mais segura que % para header
        borderBottomWidth: 2,
        borderBottomColor: '#e0e0e0',
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 5,
    },
    imagem: {
        height: '80%',
        width: '80%',
    },

    // --- Área de Mensagens ---
    messagesContainer: {
        flex: 1, // Ocupa todo o espaço disponível entre header e input
        padding: 15,
        justifyContent: 'flex-end', // Começa a mostrar mensagens de baixo para cima (opcional)
    },
    bubble: {
        padding: 10,
        borderRadius: 10,
        marginBottom: 10,
        maxWidth: '80%',
    },
    bubbleMinha: {
        alignSelf: 'flex-end', // Alinha à direita
        backgroundColor: '#1135d6', // Azul do seu tema
        borderBottomRightRadius: 0,
    },
    bubbleOutro: {
        alignSelf: 'flex-start', // Alinha à esquerda
        backgroundColor: '#f1f1f1',
        borderBottomLeftRadius: 0,
    },
    textMinha: {
        color: '#fff',
        fontSize: 16,
    },
    textOutro: {
        color: '#000',
        fontSize: 16,
    },

    // --- Input Area ---
    inputContainer: {
        flexDirection: 'row',
        padding: 10,
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
        backgroundColor: '#fff',
        alignItems: 'center',
    },
    input: {
        flex: 1,
        backgroundColor: '#f9f9f9',
        borderRadius: 20,
        paddingHorizontal: 15,
        paddingVertical: 10,
        marginRight: 10,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#ddd',
        maxHeight: 100, // Limite de altura se o texto for longo
    },
    sendButton: {
        backgroundColor: '#1135d6',
        borderRadius: 25,
        width: 50,
        height: 50,
        alignItems: 'center',
        justifyContent: 'center',
    }
});