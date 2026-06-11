import React, { useEffect, useState } from 'react';

import {View,Text,TextInput,TouchableOpacity,StyleSheet, FlatList, Alert, SafeAreaView, ScrollView, Vibration,} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';

import { Calendar } from 'react-native-calendars';

import {
  servicos,
  gerarHorariosPorServico,
} from '../services/dados';

export default function Agendamento({ navigation, clienteLogado }) {
  const [servicoSelecionado, setServicoSelecionado] = useState(null);
  const [dataSelecionada, setDataSelecionada] = useState(null);
  const [horarioSelecionado, setHorarioSelecionado] = useState(null);
  const [observacao, setObservacao] = useState('');
  const [agendamentos, setAgendamentos] = useState([]);
  const [bloqueiosAgenda, setBloqueiosAgenda] = useState([]);
  const [diasBloqueados, setDiasBloqueados] = useState([]);

  const horariosDisponiveis = servicoSelecionado
    ? gerarHorariosPorServico()
    : [];

  useEffect(() => {
  const unsubscribe = navigation.addListener('focus', () => {
    carregarDados();
  });

  return unsubscribe;
}, [navigation]);

  const carregarDados = async () => {
    const dadosAgendamentos = await AsyncStorage.getItem('agendamentos');
    setAgendamentos(
      dadosAgendamentos ? JSON.parse(dadosAgendamentos) : []
    );

    const dadosBloqueios = await AsyncStorage.getItem('bloqueiosAgenda');
    setBloqueiosAgenda(
      dadosBloqueios ? JSON.parse(dadosBloqueios) : []
    );

    const dadosDias = await AsyncStorage.getItem('diasBloqueados');
    setDiasBloqueados(dadosDias ? JSON.parse(dadosDias) : []);
  };

  const notificarProfissional = async (agendamento) => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Novo agendamento solicitado ',
        body: `${agendamento.clienteNome} solicitou ${agendamento.servico} para ${agendamento.data} às ${agendamento.horario}.`,
      },
      trigger: null,
    });
  };

  const converterHorarioParaMinutos = (horario) => {
    const [hora, minuto] = horario.split(':').map(Number);
    return hora * 60 + minuto;
  };

  const converterDataCalendarioParaBR = (dateString) => {
    const [ano, mes, dia] = dateString.split('-');
    return `${dia}/${mes}/${ano}`;
  };

  const converterDataBRParaCalendario = (dataBR) => {
    const [dia, mes, ano] = dataBR.split('/');
    return `${ano}-${mes}-${dia}`;
  };

 const dataEstaBloqueada = (dateString) => {
  const data = new Date(`${dateString}T12:00:00`);
  const domingo = data.getDay() === 0;

  return domingo || diasBloqueados.includes(dateString);
};

  const horarioEstaOcupado = (horario) => {
    if (!servicoSelecionado || !dataSelecionada) return false;

    const intervalo = 10;
    const inicioAlmoco = 12 * 60;
    const fimAlmoco = 13 * 60;
    const fimExpediente = 19 * 60;

    const novoInicio = converterHorarioParaMinutos(horario);
    const novoFim =
      novoInicio + servicoSelecionado.duracaoMinutos + intervalo;

    if (novoFim > fimExpediente) {
      return true;
    }

    if (novoInicio < fimAlmoco && novoFim > inicioAlmoco) {
      return true;
    }

    const bloqueadoPelaProfissional = bloqueiosAgenda.some((bloqueio) => {
      if (bloqueio.data !== dataSelecionada) {
        return false;
      }

      const inicioBloqueio = converterHorarioParaMinutos(bloqueio.inicio);
      const fimBloqueio = converterHorarioParaMinutos(bloqueio.fim);

      return novoInicio < fimBloqueio && novoFim > inicioBloqueio;
    });

    if (bloqueadoPelaProfissional) {
      return true;
    }

    return agendamentos.some((item) => {
      if (
        item.data !== dataSelecionada ||
        item.status === 'Recusado'
      ) {
        return false;
      }

      const inicioExistente = converterHorarioParaMinutos(item.horario);
      const duracaoExistente = item.duracaoMinutos || 60;
      const fimExistente =
        inicioExistente + duracaoExistente + intervalo;

      return novoInicio < fimExistente && novoFim > inicioExistente;
    });
  };

  const salvarAgendamento = async () => {
    if (!clienteLogado) {
      Alert.alert('Você precisa estar logada para agendar');
      navigation.navigate('Login');
      return;
    }

    if (!servicoSelecionado || !dataSelecionada || !horarioSelecionado) {
      Alert.alert('Escolha serviço, data e horário');
      return;
    }

    if (horarioEstaOcupado(horarioSelecionado)) {
      Alert.alert('Esse horário não está mais disponível');
      return;
    }

    const novoAgendamento = {
      id: Date.now().toString(),
      clienteId: clienteLogado.id,
      clienteNome: clienteLogado.nome,
      clienteTelefone: clienteLogado.telefone,
      servico: servicoSelecionado.nome,
      preco: servicoSelecionado.preco,
      duracaoMinutos: servicoSelecionado.duracaoMinutos,
      data: dataSelecionada,
      horario: horarioSelecionado,
      observacao,
      status: 'Pendente',
    };

    const novaLista = [...agendamentos, novoAgendamento];

    await AsyncStorage.setItem(
      'agendamentos',
      JSON.stringify(novaLista)
    );

    setAgendamentos(novaLista);

    Vibration.vibrate(500);

    await notificarProfissional(novoAgendamento);

    Alert.alert('Agendamento solicitado com sucesso!');
    navigation.navigate('MeusAgendamentos');
  };


const markedDates = {};

for (let i = 0; i < 365; i++) {
  const data = new Date();
  data.setDate(data.getDate() + i);

  if (data.getDay() === 0) {
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const dia = String(data.getDate()).padStart(2, '0');

    markedDates[`${ano}-${mes}-${dia}`] = {
      disabled: true,
      disableTouchEvent: true,
      selected: true,
      selectedColor: '#999',
    };
  }
}

diasBloqueados.forEach((data) => {
  markedDates[data] = {
    disabled: true,
    disableTouchEvent: true,
    selected: true,
    selectedColor: '#999',
  };
});

if (dataSelecionada) {
  const dataCalendario =
    converterDataBRParaCalendario(dataSelecionada);

  if (!markedDates[dataCalendario]?.disabled) {
    markedDates[dataCalendario] = {
      selected: true,
      selectedColor: '#c85c8e',
      selectedTextColor: '#fff',
    };
  }
}

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.titulo}>Agendar Horário</Text>

        <Text style={styles.etapa}>1. Escolha o serviço</Text>

        <FlatList
          data={servicos}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.cardOpcao,
                servicoSelecionado?.id === item.id &&
                  styles.cardSelecionado,
              ]}
              onPress={() => {
                setServicoSelecionado(item);
                setHorarioSelecionado(null);
              }}
            >
              <Text style={styles.nomeServico}>{item.nome}</Text>
              <Text style={styles.preco}>{item.preco}</Text>
              <Text style={styles.duracao}>{item.duracao}</Text>
            </TouchableOpacity>
          )}
        />

        <Text style={styles.etapa}>2. Escolha a data</Text>

        <Calendar
          onDayPress={(day) => {
            if (dataEstaBloqueada(day.dateString)) {
              Alert.alert('Esse dia não está disponível');
              return;
            }

            const dataFormatada = converterDataCalendarioParaBR(
              day.dateString
            );

            setDataSelecionada(dataFormatada);
            setHorarioSelecionado(null);
          }}
          markedDates={markedDates}
          minDate={new Date().toISOString().split('T')[0]}
          theme={{
            calendarBackground: '#F6E7E7',
            selectedDayBackgroundColor: '#c85c8e',
            selectedDayTextColor: '#fff',
            todayTextColor: '#c85c8e',
            arrowColor: '#c85c8e',
            monthTextColor: '#c85c8e',
            textMonthFontWeight: 'bold',
            textDayFontFamily: 'sans-serif',
            textMonthFontFamily: 'sans-serif-medium',
            textDayHeaderFontFamily: 'sans-serif-medium',
          }}
        />

        <Text style={styles.etapa}>3. Escolha o horário disponível</Text>

        {!servicoSelecionado && (
          <Text style={styles.aviso}>Selecione um serviço primeiro.</Text>
        )}

        {servicoSelecionado && !dataSelecionada && (
          <Text style={styles.aviso}>Selecione uma data primeiro.</Text>
        )}

        {servicoSelecionado && dataSelecionada && (
          <View style={styles.grid}>
            {horariosDisponiveis.map((horario) => {
              const ocupado = horarioEstaOcupado(horario);

              if (ocupado) {
                return null;
              }

              return (
                <TouchableOpacity
                  key={horario}
                  style={[
                    styles.opcaoPequena,
                    horarioSelecionado === horario &&
                      styles.opcaoSelecionada,
                  ]}
                  onPress={() => setHorarioSelecionado(horario)}
                >
                  <Text
                    style={
                      horarioSelecionado === horario
                        ? styles.textoSelecionado
                        : styles.textoOpcao
                    }
                  >
                    {horario}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        <Text style={styles.etapa}>4. Observações (opcional)</Text>

        <TextInput
          style={styles.inputObservacao}
          placeholder="Escreva alguma observação..."
          placeholderTextColor="#999"
          multiline
          numberOfLines={4}
          value={observacao}
          onChangeText={setObservacao}
        />

        <TouchableOpacity style={styles.botao} onPress={salvarAgendamento}>
          <Text style={styles.textoBotao}>Confirmar Agendamento</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoVoltar}
          onPress={() => navigation.navigate('Home')}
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
    paddingVertical: 25,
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

  etapa: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#4a0d35',
    marginTop: 18,
    marginBottom: 10,
  },

  cardOpcao: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f8bbd0',
  },

  cardSelecionado: {
    borderColor: '#ec407a',
    backgroundColor: '#fce4ec',
  },

  nomeServico: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4a0d35',
    fontFamily: 'sans-serif-medium',
  },

  preco: {
    color: '#ec407a',
    fontWeight: 'bold',
    marginTop: 5,
  },

  duracao: {
    color: '#777',
    marginTop: 3,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  opcaoPequena: {
    backgroundColor: '#fff',
    padding: 13,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f8bbd0',
    marginBottom: 10,
  },

  opcaoSelecionada: {
    backgroundColor: '#ec407a',
    borderColor: '#ec407a',
  },

  textoOpcao: {
    color: '#4a0d35',
    fontWeight: 'bold',
    fontFamily: 'sans-serif-medium',
  },

  textoSelecionado: {
    color: '#fff',
    fontWeight: 'bold',
    fontFamily: 'sans-serif-medium',
  },

  aviso: {
    color: '#777',
    marginBottom: 10,
    fontFamily: 'sans-serif',
  },

  inputObservacao: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#f8bbd0',
    borderRadius: 15,
    padding: 15,
    marginTop: 10,
    marginBottom: 15,
    minHeight: 100,
    textAlignVertical: 'top',
  },

  botao: {
    backgroundColor: '#c85c8e',
    padding: 16,
    borderRadius: 15,
    marginTop: 20,
  },

  botaoVoltar: {
    backgroundColor: '#e07ba7',
    padding: 16,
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