// home.tsx 
// Responsabilidade: Tela 3 - Listar compras e permitir editar/deletar itens
// Requisitos atendidos:
//   - READ (Firestore): Busca e exibe todos os itens do usuário
//   - UPDATE: Navega para a tela de edição
//   - DELETE (Firestore): Deleta itens com confirmação em Modal
//   - MODAL: Usa Modal para confirmar exclusão ("Tem certeza que deseja remover?")

import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList, Modal, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { signOut } from 'firebase/auth';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { auth, db } from '../firebase';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F6FC', paddingTop: 10 },
  header: { fontSize: 24, fontWeight: '800', color: '#7C3AED', paddingHorizontal: 20, marginBottom: 15 },
  buttonContainer: { flexDirection: 'row', gap: 10, paddingHorizontal: 20, marginBottom: 20 },
  buttonAdd: { flex: 1, backgroundColor: '#06B6D4', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  buttonLogout: { flex: 1, backgroundColor: '#EF4444', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  listContent: { paddingHorizontal: 20 },
  itemContainer: { backgroundColor: '#FFFFFF', padding: 16, marginVertical: 10, borderRadius: 12, borderLeftWidth: 5, borderLeftColor: '#7C3AED', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 },
  itemName: { fontSize: 16, fontWeight: '700', color: '#1F2937', marginBottom: 6 },
  itemDetails: { fontSize: 13, color: '#6B7280', marginVertical: 4, lineHeight: 20 },
  itemActions: { flexDirection: 'row', gap: 8, marginTop: 12 },
  actionBtn: { flex: 1, paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
  editBtn: { backgroundColor: '#06B6D4' },
  deleteBtn: { backgroundColor: '#EF4444' },
  actionText: { color: '#FFFFFF', fontWeight: '600', fontSize: 13 },
  totalContainer: { backgroundColor: '#7C3AED', marginHorizontal: 20, marginVertical: 15, padding: 16, borderRadius: 12, alignItems: 'center' },
  totalText: { fontSize: 18, fontWeight: '800', color: '#FFFFFF' },
  emptyText: { textAlign: 'center', color: '#6B7280', marginTop: 40, fontSize: 14 },
});

function HomeScreen({ navigation }: any) {
  // estado para armazenar a lista de itens do usuário
  const [items, setItems] = useState<any[]>([]);
  // estado para controlar se o Modal de confirmação está visível
  const [modalVisible, setModalVisible] = useState(false);
  // estado para armazenar o ID do item que será deletado
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Função que busca (READ) todos os itens do usuário no Firestore
  // Usa getDocs() que lê documentos de uma coleção
  const fetchItems = async () => {
    // Pega o usuário autenticado (Firebase Auth)
    const user = auth.currentUser;
    if (!user) return; // Se não tem usuário logado, retorna
    
    // Busca a subcoleção 'shopping' dentro do documento do usuário no Firestore
    // Estrutura: users/{uid}/shopping/{itemId}
    const snapshot = await getDocs(collection(db, 'users', user.uid, 'shopping'));
    const list: any[] = [];
    
    // Percorre cada documento e adiciona à lista com o ID
    snapshot.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
    
    // Atualiza o estado com a lista de itens
    setItems(list);
  };

  // useEffect executa uma vez quando a tela carrega
  // Busca os itens do usuário no Firestore
  useEffect(() => { fetchItems(); }, []);

  // useFocusEffect recarrega a lista quando volta para a tela HOME
  // Isso garante que mostra itens recém-adicionados ou atualizados
  useFocusEffect(
    React.useCallback(() => {
      fetchItems();
    }, [])
  );

  // Função que DELETE um item do Firestore
  // Mas ANTES, mostra um Modal pedindo confirmação
  const confirmDelete = async () => {
    const user = auth.currentUser;
    if (!user || !selectedId) return;
    
    // deleteDoc() remove um documento específico do Firestore
    // Estrutura: users/{uid}/shopping/{itemId}
    await deleteDoc(doc(db, 'users', user.uid, 'shopping', selectedId));
    
    // Fecha o Modal
    setModalVisible(false);
    
    // Recarrega a lista para mostrar o item removido
    fetchItems();
  };

  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity || 0), 0);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Minha Compra</Text>
      
      <View style={styles.buttonContainer}>
        <View style={styles.buttonAdd}>
          <Button title="+ Adicionar" onPress={() => navigation.navigate('Item')} color="#06B6D4" />
        </View>
        <View style={styles.buttonLogout}>
          <Button title="Sair" onPress={() => signOut(auth)} color="#EF4444" />
        </View>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhum item adicionado</Text>}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemDetails}>Categoria: {item.category}</Text>
            <Text style={styles.itemDetails}>Qtd: {item.quantity} | R$ {item.price?.toFixed(2)}</Text>
            <Text style={styles.itemDetails}>Subtotal: R$ {(item.price * item.quantity).toFixed(2)}</Text>
            <View style={styles.itemActions}>
              <View style={[styles.actionBtn, styles.editBtn]}>
                <Button title="Editar" onPress={() => navigation.navigate('Item', { item })} color="#06B6D4" />
              </View>
              <View style={[styles.actionBtn, styles.deleteBtn]}>
                <Button title="X" onPress={() => { setSelectedId(item.id); setModalVisible(true); }} color="#EF4444" />
              </View>
            </View>
          </View>
        )}
      />

      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>Total: R$ {totalPrice.toFixed(2)}</Text>
      </View>

      {/* MODAL */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <View style={{ backgroundColor: '#FFFFFF', padding: 24, borderRadius: 16, width: '80%' }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#1F2937', marginBottom: 20 }}>Remover este item?</Text>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <View style={{ flex: 1, backgroundColor: '#E5E7EB', borderRadius: 8 }}>
                <Button title="Cancelar" onPress={() => setModalVisible(false)} color="#6B7280" />
              </View>
              <View style={{ flex: 1, backgroundColor: '#EF4444', borderRadius: 8 }}>
                <Button title="Remover" onPress={confirmDelete} color="#EF4444" />
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default HomeScreen;