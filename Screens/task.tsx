// task.tsx (Tela de Item)
// Responsabilidade: Tela 4 - Adicionar novo item ou editar item existente
// Requisitos atendidos:
//   - CREATE (Firestore): Adiciona novo item quando não há 'item' nos parâmetros
//   - UPDATE (Firestore): Edita item existente quando há 'item' nos parâmetros

import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { addDoc, updateDoc, doc, collection } from 'firebase/firestore';
import { auth, db } from '../firebase';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F6FC', paddingHorizontal: 20, paddingTop: 20 },
  header: { fontSize: 28, fontWeight: '800', color: '#7C3AED', marginBottom: 10 },
  label: { fontSize: 14, fontWeight: '600', color: '#1F2937', marginTop: 20, marginBottom: 8 },
  input: { borderWidth: 2, borderColor: '#E5E7EB', borderRadius: 12, padding: 14, backgroundColor: '#FFFFFF', fontSize: 14, color: '#1F2937', marginBottom: 15 },
  buttonContainer: { gap: 12, marginTop: 20 },
  saveBtn: { backgroundColor: '#7C3AED', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  cancelBtn: { backgroundColor: '#6B7280', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
  loading: { justifyContent: 'center', alignItems: 'center' },
});

function ItemScreen({ route, navigation }: any) {
  const item = route?.params?.item;
  
  const [name, setName] = useState(item?.name || '');
  const [category, setCategory] = useState(item?.category || '');
  const [quantity, setQuantity] = useState(item?.quantity?.toString() || '1');
  const [price, setPrice] = useState(item?.price?.toString() || '');
  const [loading, setLoading] = useState(false);

  const saveItem = async () => {
    if (!name.trim() || !category.trim() || !quantity || !price) {
      alert('Preencha todos os campos!');
      return;
    }
    
    const quantityNum = parseInt(quantity);
    const priceNum = parseFloat(price);
    
    if (isNaN(quantityNum) || quantityNum <= 0) {
      alert('Quantidade deve ser um número positivo');
      return;
    }
    
    if (isNaN(priceNum) || priceNum <= 0) {
      alert('Preço deve ser um número positivo');
      return;
    }
    
    const user = auth.currentUser;
    if (!user) {
      alert('Erro: Usuário não autenticado');
      return;
    }
    
    setLoading(true);
    
    const itemData: any = {
      name: name.trim(),
      category: category.trim(),
      quantity: quantityNum,
      price: priceNum,
      updatedAt: new Date().toISOString(),
    };
    
    try {
      if (item?.id) {
        // UPDATE
        await updateDoc(doc(db, 'users', user.uid, 'shopping', item.id), itemData);
        alert('Item atualizado com sucesso!');
      } else {
        // CREATE
        itemData.createdAt = new Date().toISOString();
        await addDoc(collection(db, 'users', user.uid, 'shopping'), itemData);
        alert('Item adicionado com sucesso!');
      }
      navigation.goBack();
    } catch (error) {
      console.error('Erro ao salvar:', error);
      alert('Erro ao salvar: ' + (error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.loading]}>
        <ActivityIndicator size="large" color="#7C3AED" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>{item ? 'Editar Item' : 'Novo Item'}</Text>
      
      <Text style={styles.label}>Nome do Produto*</Text>
      <TextInput 
        value={name} 
        onChangeText={setName} 
        placeholder="Ex: Leite" 
        placeholderTextColor="#D1D5DB"
        style={styles.input} 
      />
      
      <Text style={styles.label}>Categoria*</Text>
      <TextInput 
        value={category} 
        onChangeText={setCategory} 
        placeholder="Ex: Alimentos, Higiene, Limpeza" 
        placeholderTextColor="#D1D5DB"
        style={styles.input} 
      />
      
      <Text style={styles.label}>Quantidade*</Text>
      <TextInput 
        value={quantity} 
        onChangeText={setQuantity} 
        placeholder="1" 
        placeholderTextColor="#D1D5DB"
        keyboardType="number-pad" 
        style={styles.input} 
      />
      
      <Text style={styles.label}>Preço (R$)*</Text>
      <TextInput 
        value={price} 
        onChangeText={setPrice} 
        placeholder="0.00" 
        placeholderTextColor="#D1D5DB"
        keyboardType="decimal-pad" 
        style={styles.input} 
      />
      
      <View style={styles.buttonContainer}>
        <View style={styles.saveBtn}>
          <Button title="Salvar" onPress={saveItem} color="#7C3AED" />
        </View>
        <View style={styles.cancelBtn}>
          <Button title="Cancelar" onPress={() => navigation.goBack()} color="#6B7280" />
        </View>
      </View>
    </ScrollView>
  );
}

export default ItemScreen;