// cadastro.tsx
// Responsabilidade: Tela de Cadastro - Tela 2 do aplicativo
// Requisito atendido: AUTENTICAÇÃO (Firebase Authentication - Criar nova conta)

import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F6FC', paddingHorizontal: 20, paddingTop: 60 },
  header: { fontSize: 28, fontWeight: '800', color: '#7C3AED', marginBottom: 10, textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#6B7280', marginBottom: 40, textAlign: 'center' },
  label: { fontSize: 14, fontWeight: '600', color: '#1F2937', marginTop: 20, marginBottom: 8 },
  input: { borderWidth: 2, borderColor: '#E5E7EB', borderRadius: 12, padding: 14, backgroundColor: '#FFFFFF', fontSize: 14, color: '#1F2937', marginBottom: 15 },
});

function CadastroScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const register = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigation.replace('Home');
    } catch (error) {
      alert('Erro no cadastro: ' + (error as Error).message);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Novo Cadastro</Text>
      <Text style={styles.subtitle}>Crie sua conta para começar</Text>
      
      <Text style={styles.label}>Email</Text>
      <TextInput 
        value={email} 
        onChangeText={setEmail} 
        placeholder="seu@email.com"
        placeholderTextColor="#D1D5DB"
        style={styles.input} 
      />
      
      <Text style={styles.label}>Senha</Text>
      <TextInput 
        value={password} 
        onChangeText={setPassword} 
        placeholder="••••••••"
        placeholderTextColor="#D1D5DB"
        secureTextEntry
        style={styles.input} 
      />
      
      <Button title="Cadastrar" onPress={register} color="#7C3AED" />
      <View style={{ marginTop: 20 }}>
        <Button title="Voltar ao Login" onPress={() => navigation.navigate('Login')} color="#06B6D4" />
      </View>
    </ScrollView>
  );
}

export default CadastroScreen;