import { Feather, FontAwesome6 } from '@expo/vector-icons';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StyleSheet } from 'react-native';
import Chat from '../(tabs)/chat/chat';
import Upload from '../(tabs)/Upload/upload';
import User from '../(tabs)/User/user';

const Tab = createBottomTabNavigator();

export default function Routes() {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarStyle: {
                    backgroundColor: '#FFFF',
                    borderTopColor: 'transparent'
                },
                tabBarActiveTintColor: '#1135d6ff',
                tabBarItemStyle: {
                    paddingBottom: 5,
                    paddingTop: 5,
                },
                headerShown:false
            }}
        >
            <Tab.Screen
                name="Perfil"
                component={User}
                options={{
                    tabBarIcon:({size,color }) => (
                        <Feather name="user" size={size} color={color} />
                    )
                }}
            />

            <Tab.Screen
                name="Chat"
                component={Chat}
                options={{
                    tabBarIcon: ({ size, color }) => (
                        <FontAwesome6 name="robot" size={size} color={color}/>
                        
                    )
                }}
            />

            <Tab.Screen 
            name="Upload" 
            component={Upload} 
            options={{
                    tabBarIcon: ({ size, color }) => (
                        <Feather name="upload" size={size} color={color}/>
                        
                    )
                }}
            />

        </Tab.Navigator >
    )

};

const estilos = StyleSheet.create({
    tabBar: {
        backgroundColor: '#FFFF',
        borderTopColor: 'transparent'
    }
});