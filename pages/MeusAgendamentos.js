import React, { useEffect, useState } from 'react';

import {View,Text,FlatList,TouchableOpacity, StyleSheet,SafeAreaView,} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

export default function MeusAgendamentos({ navigation, clienteLogado }) {
  const [agendamentos, setAgendamentos] = useState([]);
  const [mostrarAntigos, setMostrarAntigos] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      carregar();
    });

    return unsubscribe;
  }, [navigation]);

  const converterDataHoraParaDate = (data, horario) => {
    if (!data || !horario) {
      return null;
    }

    const [dia, mes, ano] = data.split('/').map(Number);
    const [hora, minuto] = horario.split(':').map(Number);

    return new Date(ano, mes - 1, dia, hora, minuto);
  };

  const carregar = async () => {
    const dados = await AsyncStorage.getItem('agendamentos');
    const lista = dados ? JSON.parse(dados) : [];

    if (clienteLogado) {
      const meus = lista.filter(
        (item) => item.clienteId === clienteLogado.id
      );

      setAgendamentos(meus);
    }
  };

  const agendamentosAtuais = agendamentos
    .filter((item) => {
      const dataHora = converterDataHoraParaDate(
        item.data,
        item.horario
      );

      if (!dataHora) {
        return false;
      }

      return dataHora >= new Date();
    })
    .sort((a, b) => {
      const dataA = converterDataHoraParaDate(a.data, a.horario);
      const dataB = converterDataHoraParaDate(b.data, b.horario);

      return dataA - dataB;
    });

  const agendamentosAntigos = agendamentos
    .filter((item) => {
      const dataHora = converterDataHoraParaDate(
        item.data,
        item.horario
      );

      if (!dataHora) {
        return false;
      }

      return dataHora < new Date();
    })
    .sort((a, b) => {
      const dataA = converterDataHoraParaDate(a.data, a.horario);
      const dataB = converterDataHoraParaDate(b.data, b.horario);

      return dataB - dataA;
    });

  const renderCard = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.servico}>{item.servico}</Text>
      <Text>Data: {item.data}</Text>
      <Text>Horário: {item.horario}</Text>
      <Text>Preço: {item.preco}</Text>
      <Text style={styles.status}>Status: {item.status}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Meus Agendamentos</Text>

        {!mostrarAntigos ? (
          <>
            <Text style={styles.subtitulo}>Próximos agendamentos</Text>

            <FlatList
              data={agendamentosAtuais}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.lista}
              ListEmptyComponent={
                <Text style={styles.vazio}>
                  Nenhum agendamento atual.
                </Text>
              }
              renderItem={renderCard}
            />
          </>
        ) : (
          <>
            <Text style={styles.subtitulo}>Agendamentos anteriores</Text>

            <FlatList
              data={agendamentosAntigos}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.lista}
              ListEmptyComponent={
                <Text style={styles.vazio}>
                  Nenhum agendamento anterior.
                </Text>
              }
              renderItem={renderCard}
            />
          </>
        )}

        <TouchableOpacity
          style={styles.botaoHistorico}
          onPress={() => setMostrarAntigos(!mostrarAntigos)}
        >
          <Text style={styles.textoBotao}>
            {mostrarAntigos
              ? 'Ver próximos agendamentos'
              : 'Ver agendamentos anteriores'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => navigation.navigate('Agendamento')}
        >
          <Text style={styles.textoBotao}>Novo agendamento</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F6E7E7',
  },

  container: {
    flex: 1,
    backgroundColor: '#F6E7E7',
    paddingHorizontal: '6%',
    paddingTop: 20,
    paddingBottom: 20,
  },

  lista: {
    paddingBottom: 10,
  },

  titulo: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#c85c8e',
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: 'sans-serif-medium',
  },

  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4a0d35',
    marginBottom: 10,
    marginTop: 10,
    fontFamily: 'sans-serif-medium',
  },

  vazio: {
    textAlign: 'center',
    color: '#777',
    marginBottom: 15,
  },

  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#f8bbd0',
  },

  servico: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#4a0d35',
    marginBottom: 8,
  },

  status: {
    marginTop: 8,
    fontWeight: 'bold',
    color: '#ec407a',
  },

  botaoHistorico: {
    backgroundColor: '#c85c8e',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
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