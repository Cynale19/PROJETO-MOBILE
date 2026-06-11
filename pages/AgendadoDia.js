import React, { useEffect, useState } from 'react';

import { View, Text, FlatList, TouchableOpacity, StyleSheet,SafeAreaView, ScrollView,} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Calendar } from 'react-native-calendars';

export default function AgendaDia({ navigation }) {
  const [agendamentos, setAgendamentos] = useState([]);
  const [dataSelecionada, setDataSelecionada] = useState(null);

  useEffect(() => {
    carregar();
  }, []);

  const carregar = async () => {
    const dados = await AsyncStorage.getItem('agendamentos');
    setAgendamentos(dados ? JSON.parse(dados) : []);
  };

  const converterDataCalendarioParaBR = (dateString) => {
    const [ano, mes, dia] = dateString.split('-');
    return `${dia}/${mes}/${ano}`;
  };

  const converterDataBRParaCalendario = (dataBR) => {
    const [dia, mes, ano] = dataBR.split('/');
    return `${ano}-${mes}-${dia}`;
  };

  const agendamentosDoDia = agendamentos
    .filter((item) => item.data === dataSelecionada)
    .sort((a, b) => a.horario.localeCompare(b.horario));

  const totalClientes = agendamentosDoDia.length;

  const totalValor = agendamentosDoDia.reduce((total, item) => {
    const valor = Number(
      item.preco
        .replace('R$', '')
        .replace('.', '')
        .replace(',', '.')
        .trim()
    );

    return total + valor;
  }, 0);

  const markedDates = {};

  if (dataSelecionada) {
    const dataCalendario = converterDataBRParaCalendario(dataSelecionada);

    markedDates[dataCalendario] = {
      selected: true,
      selectedColor: '#c85c8e',
      selectedTextColor: '#fff',
    };
  }

  const renderAgendamento = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.nome}>
        {item.horario} - {item.clienteNome}
      </Text>

      <Text>Serviço: {item.servico}</Text>
      <Text>Status: {item.status}</Text>
      <Text>Preço: {item.preco}</Text>

      {item.observacao ? (
        <Text>Observação: {item.observacao}</Text>
      ) : null}
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.titulo}>Agenda por Dia</Text>

        <Calendar
          onDayPress={(day) => {
            const dataFormatada = converterDataCalendarioParaBR(
              day.dateString
            );

            setDataSelecionada(dataFormatada);
          }}
          markedDates={markedDates}
          theme={{
            calendarBackground: '#F6E7E7',
            selectedDayBackgroundColor: '#c85c8e',
            selectedDayTextColor: '#fff',
            todayTextColor: '#c85c8e',
            arrowColor: '#c85c8e',
            monthTextColor: '#c85c8e',
            textMonthFontWeight: 'bold',
          }}
        />

        {dataSelecionada && (
          <>
            <View style={styles.resumo}>
              <Text style={styles.resumoTexto}>
                Data: {dataSelecionada}
              </Text>

              <Text style={styles.resumoTexto}>
                Total de clientes: {totalClientes}
              </Text>

              <Text style={styles.resumoTexto}>
                Total previsto: R$ {totalValor.toFixed(2)}
              </Text>
            </View>

            {agendamentosDoDia.length === 0 ? (
              <Text style={styles.vazio}>
                Nenhum agendamento nesse dia.
              </Text>
            ) : (
              <FlatList
                data={agendamentosDoDia}
                keyExtractor={(item) => item.id}
                renderItem={renderAgendamento}
                scrollEnabled={false}
                contentContainerStyle={styles.lista}
              />
            )}
          </>
        )}

        <TouchableOpacity
          style={styles.botaoVoltar}
          onPress={() => navigation.navigate('AgendaProfissional')}
        >
          <Text style={styles.textoBotao}>Voltar</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F6E7E7',
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: '6%',
    paddingTop: 20,
    paddingBottom: 30,
    backgroundColor: '#F6E7E7',
  },

  titulo: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#c85c8e',
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: 'sans-serif-medium',
  },

  resumo: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    marginTop: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#f8bbd0',
  },

  resumoTexto: {
    fontWeight: 'bold',
    color: '#4a0d35',
    marginBottom: 5,
  },

  lista: {
    paddingBottom: 10,
  },

  vazio: {
    textAlign: 'center',
    color: '#777',
    marginTop: 20,
    marginBottom: 20,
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
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4a0d35',
    marginBottom: 8,
  },

  botaoVoltar: {
    backgroundColor: '#c85c8e',
    padding: 15,
    borderRadius: 15,
    marginTop: 10,
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'sans-serif-medium',
  },
});
