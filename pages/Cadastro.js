import React, { useState } from 'react';

import {Text, TextInput,TouchableOpacity,StyleSheet, Alert, SafeAreaView, ScrollView, KeyboardAvoidingView, Platform,} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { criptografar } from '../services/crypto';

export default function Cadastro({ navigation }) {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const cadastrar = async () => {
    if (!nome || !telefone || !email || !senha) {
      Alert.alert('Preencha todos os campos');
      return;
    }

    const telefoneLimpo = telefone.replace(/\D/g, '');

    if (telefoneLimpo.length < 10) {
      Alert.alert(
        'Telefone inválido',
        'Digite o telefone com DDD. Ex: 21999998888'
      );
      return;
    }

    const dados = await AsyncStorage.getItem('clientes');
    const clientes = dados ? JSON.parse(dados) : [];

    const existe = clientes.find((cliente) => cliente.email === email);

    if (existe) {
      Alert.alert('Este e-mail já está cadastrado');
      return;
    }

    const senhaHash = await criptografar(senha);

    const novoCliente = {
      id: Date.now().toString(),
      nome,
      telefone: telefoneLimpo,
      email,
      senha: senhaHash,
    };

    clientes.push(novoCliente);

    await AsyncStorage.setItem('clientes', JSON.stringify(clientes));

    Alert.alert('Cadastro realizado com sucesso!');
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.titulo}>Cadastro da Cliente</Text>

          <TextInput
            style={styles.input}
            placeholder="Nome completo"
            value={nome}
            onChangeText={setNome}
          />

          <TextInput
            style={styles.input}
            placeholder="Telefone com DDD"
            value={telefone}
            onChangeText={setTelefone}
            keyboardType="phone-pad"
            maxLength={15}
          />

          <TextInput
            style={styles.input}
            placeholder="E-mail"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Senha"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
          />

          <TouchableOpacity style={styles.botaoCadastrar} onPress={cadastrar}>
            <Text style={styles.textoBotao}>Cadastrar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoVoltar}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.textoBotao}>Voltar</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F6E7E7',
  },

  flex: {
    flex: 1,
  },

  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: '6%',
    paddingVertical: 25,
    backgroundColor: '#F6E7E7',
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#c85c8e',
    marginBottom: 25,
    textAlign: 'center',
    fontFamily: 'sans-serif-medium',
  },

  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#f8bbd0',
    borderRadius: 15,
    padding: 14,
    marginBottom: 10,
  },

  botaoCadastrar: {
    backgroundColor: '#c85c8e',
    padding: 16,
    borderRadius: 15,
    marginBottom: 12,
    marginTop: 10,
  },

  botaoVoltar: {
    backgroundColor: '#e07ba7',
    padding: 16,
    borderRadius: 15,
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'sans-serif-medium',
  },
});