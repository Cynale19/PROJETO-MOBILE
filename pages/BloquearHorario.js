import React, { useEffect, useState } from 'react';

import {Text,TouchableOpacity,StyleSheet,Alert, SafeAreaView, ScrollView, View,} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Calendar } from 'react-native-calendars';

import { gerarHorariosPorServico } from '../services/dados';

export default function BloquearHorario({ navigation }) {
  const [dataSelecionada, setDataSelecionada] = useState(null);
  const [inicioSelecionado, setInicioSelecionado] = useState(null);
  const [fimSelecionado, setFimSelecionado] = useState(null);
  const [bloqueiosAgenda, setBloqueiosAgenda] = useState([]);

  const horarios = gerarHorariosPorServico();

  useEffect(() => {
    carregarBloqueios();
  }, []);

  const carregarBloqueios = async () => {
    const dados = await AsyncStorage.getItem('bloqueiosAgenda');
    setBloqueiosAgenda(dados ? JSON.parse(dados) : []);
  };

  const converterDataCalendarioParaBR = (dateString) => {
    const [ano, mes, dia] = dateString.split('-');
    return `${dia}/${mes}/${ano}`;
  };

  const converterDataBRParaCalendario = (dataBR) => {
    const [dia, mes, ano] = dataBR.split('/');
    return `${ano}-${mes}-${dia}`;
  };

  const salvarBloqueio = async () => {
    if (!dataSelecionada || !inicioSelecionado || !fimSelecionado) {
      Alert.alert('Selecione data, horário inicial e horário final');
      return;
    }

    if (inicioSelecionado >= fimSelecionado) {
      Alert.alert('O horário final precisa ser maior que o inicial');
      return;
    }

    const novoBloqueio = {
      id: Date.now().toString(),
      data: dataSelecionada,
      inicio: inicioSelecionado,
      fim: fimSelecionado,
    };

    const novaLista = [...bloqueiosAgenda, novoBloqueio];

    await AsyncStorage.setItem(
      'bloqueiosAgenda',
      JSON.stringify(novaLista)
    );

    setBloqueiosAgenda(novaLista);

    Alert.alert('Horário bloqueado com sucesso!');
  };

  const markedDates = {};

  if (dataSelecionada) {
    const dataCalendario =
      converterDataBRParaCalendario(dataSelecionada);

    markedDates[dataCalendario] = {
      selected: true,
      selectedColor: '#c85c8e',
      selectedTextColor: '#fff',
    };
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titulo}>Bloquear Horário</Text>

        <Text style={styles.etapa}>1. Escolha a data</Text>

        <Calendar
          onDayPress={(day) => {
            const dataFormatada = converterDataCalendarioParaBR(
              day.dateString
            );

            setDataSelecionada(dataFormatada);
            setInicioSelecionado(null);
            setFimSelecionado(null);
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
          }}
        />

        <Text style={styles.etapa}>2. Horário inicial</Text>

        <View style={styles.grid}>
          {horarios.map((horario) => (
            <TouchableOpacity
              key={`inicio-${horario}`}
              style={[
                styles.opcao,
                inicioSelecionado === horario && styles.selecionado,
              ]}
              onPress={() => setInicioSelecionado(horario)}
            >
              <Text
                style={
                  inicioSelecionado === horario
                    ? styles.textoSelecionado
                    : styles.textoOpcao
                }
              >
                {horario}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.etapa}>3. Horário final</Text>

        <View style={styles.grid}>
          {horarios.map((horario) => (
            <TouchableOpacity
              key={`fim-${horario}`}
              style={[
                styles.opcao,
                fimSelecionado === horario && styles.selecionado,
              ]}
              onPress={() => setFimSelecionado(horario)}
            >
              <Text
                style={
                  fimSelecionado === horario
                    ? styles.textoSelecionado
                    : styles.textoOpcao
                }
              >
                {horario}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.botao} onPress={salvarBloqueio}>
          <Text style={styles.textoBotao}>Salvar bloqueio</Text>
        </TouchableOpacity>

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

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  opcao: {
    backgroundColor: '#fff',
    padding: 13,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f8bbd0',
    marginBottom: 10,
  },

  selecionado: {
    backgroundColor: '#c85c8e',
    borderColor: '#c85c8e',
  },

  textoOpcao: {
    color: '#4a0d35',
    fontWeight: 'bold',
  },

  textoSelecionado: {
    color: '#fff',
    fontWeight: 'bold',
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