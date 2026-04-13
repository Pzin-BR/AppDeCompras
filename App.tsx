// App.tsx
// Responsabilidade: Componente principal que gerencia a navegação entre as 4 telas
// Requisito atendido: NAVEGAÇÃO (mínimo 3 telas requeridas) - Implementação: 4 telas (Login, Cadastro, Home, Item)

import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack'; // Stack Navigator para navegação entre telas

import LoginScreen from './Screens/login'; // Tela 1: Login (AUTENTICAÇÃO)
import CadastroScreen from './Screens/cadastro'; // Tela 2: Cadastro (AUTENTICAÇÃO)
import HomeScreen from './Screens/home'; // Tela 3: Lista de compras (READ + DELETE com MODAL)
import ItemScreen from './Screens/task'; // Tela 4: Adicionar/Editar item (CREATE + UPDATE)

const Stack = createNativeStackNavigator();

// Componente principal do aplicativo
export default function App() {
  return (
    <NavigationContainer>
      {/* Stack.Navigator gerencia a navegação entre as 4 telas */}
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={{ 
          headerStyle: { backgroundColor: '#7C3AED' },
          headerTintColor: '#FFFFFF', 
          headerTitleStyle: { fontWeight: '800', fontSize: 18 },
          headerShown: true,
        }}
      >
        {/* Tela 1 e 2: Login e Cadastro (com headerShown: false para tela customizada) */}
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'ShopList', headerShown: false }} />
        <Stack.Screen name="Cadastro" component={CadastroScreen} options={{ title: 'Cadastro', headerShown: false }} />
        {/* Tela 3 e 4: Home e Item (com header automático para navegação) */}
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Minha Compra' }} />
        <Stack.Screen name="Item" component={ItemScreen} options={{ title: 'Item de Compra' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}