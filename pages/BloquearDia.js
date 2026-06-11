import React, { useEffect, useState } from 'react';

import {Text, TouchableOpacity, StyleSheet,Alert, SafeAreaView, ScrollView,} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Calendar } from 'react-native-calendars';

export default function BloquearDia() {
  const [dataSelecionada, setDataSelecionada] = useState(null);
  const [diasBloqueados, setDiasBloqueados] = useState([]);

  useEffect(() => {
    carregarDiasBloqueados();
  }, []);

  const carregarDiasBloqueados = async () => {
    const dados = await AsyncStorage.getItem('diasBloqueados');

    setDiasBloqueados(
      dados ? JSON.parse(dados) : []
    );
  };

  const bloquearDia = async () => {
    if (!dataSelecionada) {
      Alert.alert('Selecione uma data');
      return;
    }

    if (diasBloqueados.includes(dataSelecionada)) {
      Alert.alert('Esse dia já está bloqueado');
      return;
    }

    const novaLista = [
      ...diasBloqueados,
      dataSelecionada,
    ];

    await AsyncStorage.setItem(
      'diasBloqueados',
      JSON.stringify(novaLista)
    );

    setDiasBloqueados(novaLista);

    Alert.alert('Dia bloqueado com sucesso!');
  };

  const desbloquearDia = async (dia) => {
    const novaLista = diasBloqueados.filter(
      (item) => item !== dia
    );

    await AsyncStorage.setItem(
      'diasBloqueados',
      JSON.stringify(novaLista)
    );

    setDiasBloqueados(novaLista);
  };

  const markedDates = {};

  diasBloqueados.forEach((dia) => {
    markedDates[dia] = {
      selected: true,
      selectedColor: '#999',
      disabled: true,
      disableTouchEvent: true,
    };
  });

  if (dataSelecionada) {
    markedDates[dataSelecionada] = {
      selected: true,
      selectedColor: '#c85c8e',
    };
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titulo}>
          Bloquear Dia
        </Text>

        <Calendar
          onDayPress={(day) => {
            setDataSelecionada(day.dateString);
          }}
          markedDates={markedDates}
          minDate={
            new Date()
              .toISOString()
              .split('T')[0]
          }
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

        <TouchableOpacity
          style={styles.botao}
          onPress={bloquearDia}
        >
          <Text style={styles.textoBotao}>
            Bloquear Dia
          </Text>
        </TouchableOpacity>

        <Text style={styles.subtitulo}>
          Dias Bloqueados
        </Text>

        {diasBloqueados.length === 0 && (
          <Text style={styles.vazio}>
            Nenhum dia bloqueado.
          </Text>
        )}

        {diasBloqueados.map((dia) => (
          <TouchableOpacity
            key={dia}
            style={styles.cardDia}
            onPress={() =>
              desbloquearDia(dia)
            }
          >
            <Text style={styles.textoDia}>
              {dia}
            </Text>

            <Text style={styles.remover}>
              Toque para desbloquear
            </Text>
          </TouchableOpacity>
        ))}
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
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#c85c8e',
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: 'sans-serif-medium',
  },

  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 10,
    color: '#4a0d35',
  },

  botao: {
    backgroundColor: '#c85c8e',
    padding: 15,
    borderRadius: 15,
    marginTop: 20,
  },

  textoBotao: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontFamily: 'sans-serif-medium',
  },

  vazio: {
    color: '#777',
    textAlign: 'center',
    marginTop: 10,
  },

  cardDia: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#f8bbd0',
  },

  textoDia: {
    fontWeight: 'bold',
    color: '#4a0d35',
  },

  remover: {
    color: '#e53935',
    marginTop: 5,
    fontSize: 12,
  },
});