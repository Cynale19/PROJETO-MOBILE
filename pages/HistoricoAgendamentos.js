import React, { useEffect, useState } from 'react';

import {View,Text,FlatList,StyleSheet, SafeAreaView,} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HistoricoAgendamentos() {
  const [historico, setHistorico] = useState([]);

  useEffect(() => {
    carregarHistorico();
  }, []);

  const converterDataHoraParaDate = (data, horario) => {
    if (!data || !horario) {
      return null;
    }

    const [dia, mes, ano] = data.split('/').map(Number);
    const [hora, minuto] = horario.split(':').map(Number);

    return new Date(ano, mes - 1, dia, hora, minuto);
  };

  const carregarHistorico = async () => {
    const dados = await AsyncStorage.getItem('agendamentos');
    const lista = dados ? JSON.parse(dados) : [];

    const antigos = lista
      .filter((item) => {
        const dataHoraAgendamento = converterDataHoraParaDate(
          item.data,
          item.horario
        );

        if (!dataHoraAgendamento) {
          return false;
        }

        return dataHoraAgendamento < new Date();
      })
      .sort((a, b) => {
        const dataA = converterDataHoraParaDate(a.data, a.horario);
        const dataB = converterDataHoraParaDate(b.data, b.horario);

        return dataB - dataA;
      });

    setHistorico(antigos);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Histórico de Agendamentos</Text>

        <FlatList
          data={historico}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <Text style={styles.vazio}>Nenhum agendamento antigo.</Text>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.nome}>{item.clienteNome}</Text>
              <Text>Serviço: {item.servico}</Text>
              <Text>Data: {item.data}</Text>
              <Text>Horário: {item.horario}</Text>
              <Text>Preço: {item.preco}</Text>
              <Text style={styles.status}>Status: {item.status}</Text>
            </View>
          )}
        />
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

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#c85c8e',
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: 'sans-serif-medium',
  },

  vazio: {
    textAlign: 'center',
    color: '#777',
    marginTop: 40,
  },

  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#f8bbd0',
  },

  nome: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#4a0d35',
    marginBottom: 8,
  },

  status: {
    marginTop: 8,
    fontWeight: 'bold',
    color: '#c85c8e',
  },
});