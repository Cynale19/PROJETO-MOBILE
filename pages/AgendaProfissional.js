import React, { useEffect, useState } from 'react';

import {View,Text,FlatList,TouchableOpacity,StyleSheet,Alert,Linking,SafeAreaView,} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';

export default function AgendaProfissional({ navigation }) {
  const [agendamentos, setAgendamentos] = useState([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      carregar();
    });

    return unsubscribe;
  }, [navigation]);

  const carregar = async () => {
    const dados = await AsyncStorage.getItem('agendamentos');
    setAgendamentos(dados ? JSON.parse(dados) : []);
  };

  const atualizarStatus = async (id, novoStatus) => {
    const novaLista = agendamentos.map((item) =>
      item.id === id ? { ...item, status: novoStatus } : item
    );

    setAgendamentos(novaLista);

    await AsyncStorage.setItem(
      'agendamentos',
      JSON.stringify(novaLista)
    );

    const agendamentoAtualizado = novaLista.find(
      (item) => item.id === id
    );

    await Notifications.scheduleNotificationAsync({
      content: {
        title:
          novoStatus === 'Confirmado'
            ? 'Agendamento confirmado'
            : 'Agendamento recusado',
        body: `${agendamentoAtualizado.clienteNome}, seu agendamento foi ${novoStatus.toLowerCase()}.`,
      },
      trigger: null,
    });

    Alert.alert(`Agendamento ${novoStatus.toLowerCase()}!`);
  };

  const enviarWhatsapp = async (item) => {
    let telefone = item.clienteTelefone || '';

    telefone = telefone.replace(/\D/g, '');

    if (telefone.length === 11) {
      telefone = `55${telefone}`;
    }

    if (!telefone.startsWith('55') || telefone.length < 12) {
      Alert.alert(
        'Telefone inválido',
        'O telefone precisa estar com DDD. Ex: 21999998888'
      );
      return;
    }

    const mensagem = `Olá ${item.clienteNome}, seu agendamento de ${item.servico} para ${item.data} às ${item.horario} foi ${item.status.toLowerCase()}.`;

    const url = `https://api.whatsapp.com/send?phone=${telefone}&text=${encodeURIComponent(
      mensagem
    )}`;

    await Linking.openURL(url);
  };

  const converterDataHoraParaDate = (data, horario) => {
    if (!data || !horario) {
      return null;
    }

    const [dia, mes, ano] = data.split('/').map(Number);
    const [hora, minuto] = horario.split(':').map(Number);

    return new Date(ano, mes - 1, dia, hora, minuto);
  };

  const agendamentosAtuais = agendamentos.filter((item) => {
    const dataHora = converterDataHoraParaDate(
      item.data,
      item.horario
    );

    if (!dataHora) {
      return false;
    }

    return dataHora >= new Date();
  });

  const agendamentosOrdenados = [...agendamentosAtuais].sort((a, b) => {
    if (a.status === 'Pendente' && b.status !== 'Pendente') {
      return -1;
    }

    if (a.status !== 'Pendente' && b.status === 'Pendente') {
      return 1;
    }

    const dataA = converterDataHoraParaDate(a.data, a.horario);
    const dataB = converterDataHoraParaDate(b.data, b.horario);

    return dataA - dataB;
  });

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Agenda da Profissional</Text>

        <FlatList
          data={agendamentosOrdenados}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.lista}
          ListEmptyComponent={
            <Text style={styles.vazio}>
              Nenhum agendamento solicitado.
            </Text>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.nome}>{item.clienteNome}</Text>

              <Text>Serviço: {item.servico}</Text>
              <Text>Data: {item.data}</Text>
              <Text>Horário: {item.horario}</Text>
              <Text>Preço: {item.preco}</Text>

              {item.observacao ? (
                <Text>Observação: {item.observacao}</Text>
              ) : null}

              <Text style={styles.status}>Status: {item.status}</Text>

              <View style={styles.linhaBotoes}>
                <TouchableOpacity
                  style={styles.botaoConfirmar}
                  onPress={() =>
                    atualizarStatus(item.id, 'Confirmado')
                  }
                >
                  <Text style={styles.textoBotao}>Confirmar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.botaoRecusar}
                  onPress={() =>
                    atualizarStatus(item.id, 'Recusado')
                  }
                >
                  <Text style={styles.textoBotao}>Recusar</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.botaoWhatsapp}
                onPress={() => enviarWhatsapp(item)}
              >
                <Text style={styles.textoBotao}>Enviar WhatsApp</Text>
              </TouchableOpacity>
            </View>
          )}
        />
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
    paddingBottom: 20,
  },

  titulo: {
    fontSize: 27,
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
    color: '#ec407a',
  },

  linhaBotoes: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },

  botaoConfirmar: {
    flex: 1,
    backgroundColor: '#43a047',
    padding: 12,
    borderRadius: 12,
  },

  botaoRecusar: {
    flex: 1,
    backgroundColor: '#e53935',
    padding: 12,
    borderRadius: 12,
  },

  botaoWhatsapp: {
    backgroundColor: '#25D366',
    padding: 12,
    borderRadius: 12,
    marginTop: 10,
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'sans-serif-medium',
  },
});