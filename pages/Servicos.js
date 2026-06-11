import React from 'react';

import {View,Text,FlatList,Image,TouchableOpacity,StyleSheet,SafeAreaView} from 'react-native';

import { servicos } from '../services/dados';

export default function Servicos({ navigation, clienteLogado }) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Nossos Serviços</Text>
        <Text style={styles.subtitulo}>Confira valores e informações</Text>

        <FlatList
          data={servicos}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.lista}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={item.imagem} style={styles.imagem} />

              <View style={styles.info}>
                <Text style={styles.nome}>{item.nome}</Text>
                <Text style={styles.preco}>{item.preco}</Text>
                <Text style={styles.duracao}>{item.duracao}</Text>
                <Text style={styles.descricao}>{item.descricao}</Text>
              </View>
            </View>
          )}
        />

        {clienteLogado ? (
          <TouchableOpacity
            style={styles.botao}
            onPress={() => navigation.navigate('Agendamento')}
          >
            <Text style={styles.textoBotao}>Agendar agora</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.botao}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.textoBotao}>Entrar para agendar</Text>
          </TouchableOpacity>
        )}
        
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6E7E7' },

  container: {
    flex: 1,
    backgroundColor: '#F6E7E7',
    paddingHorizontal: '6%',
    paddingTop: 20,
    paddingBottom: 20,
  },
  lista: { paddingBottom: 20 },
  titulo: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#c85c8e',
    textAlign: 'center',
    fontFamily: 'sans-serif-medium',
  },
  subtitulo: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 20,
    fontFamily: 'sans-serif-medium',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    marginBottom: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#f8bbd0',
  },
  imagem: {
    width: '100%',
    height: 270,
  },
  info: { padding: 15 },
  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4a0d35',
  },
  preco: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#c85c8e',
    marginTop: 5,
  },
  duracao: {
    color: '#666',
    marginTop: 3,
  },
  descricao: {
    color: '#333',
    marginTop: 8,
  },
  botao: {
    backgroundColor: '#c85c8e',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'sans-serif-medium',
  },
});