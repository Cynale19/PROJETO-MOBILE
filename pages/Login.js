import React, { useState } from 'react';

import {Text,TextInput,TouchableOpacity,StyleSheet,Alert,SafeAreaView,ScrollView,KeyboardAvoidingView,Platform} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { criptografar } from '../services/crypto';

export default function Login({ navigation, salvarSessaoCliente }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const entrar = async () => {
    const dados = await AsyncStorage.getItem('clientes');
    const clientes = dados ? JSON.parse(dados) : [];

    const cliente = clientes.find((item) => item.email === email);

    if (!cliente) {
      Alert.alert('Cliente não encontrado');
      return;
    }

    const senhaDigitadaCrip = await criptografar(senha);

    if (cliente.senha !== senhaDigitadaCrip) {
      Alert.alert('Senha incorreta');
      return;
    }

    await salvarSessaoCliente(cliente);
    Alert.alert('Login realizado!');
    navigation.navigate('Home');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.titulo}>Login da Cliente</Text>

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

          <TouchableOpacity style={styles.botaoEntrar} onPress={entrar}>
            <Text style={styles.textoBotao}>Entrar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoCriar}
            onPress={() => navigation.navigate('Cadastro')}
          >
            <Text style={styles.textoBotao}>Criar uma conta</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6E7E7' },
  flex: { flex: 1 },

  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: '6%',
    paddingVertical: 25,
    backgroundColor: '#F6E7E7',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#c85c8e',
    marginBottom: 50,
    textAlign: 'center',
    fontFamily: 'sans-serif-medium',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#f8bbd0',
    borderRadius: 15,
    padding: 14,
    marginBottom: 15,
  },
  botaoEntrar: {
    backgroundColor: '#c85c8e',
    padding: 16,
    borderRadius: 15,
    marginBottom: 12,
  },
  botaoCriar: {
    backgroundColor: '#e07ba7',
    padding: 16,
    borderRadius: 15,
    marginBottom: 12,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'sans-serif-medium',
  },
});