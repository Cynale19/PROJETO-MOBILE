import React, { useState } from 'react';

import {Text,TextInput,TouchableOpacity,StyleSheet,Alert,SafeAreaView,ScrollView,KeyboardAvoidingView, Platform} from 'react-native';

export default function LoginProfissional({ navigation }) {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');

  const entrar = () => {
    if (usuario === 'admin' && senha === '1234') {
      Alert.alert('Acesso permitido!');
      navigation.navigate('AreaProfissional');
    } else {
      Alert.alert('Usuário ou senha incorretos');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.titulo}>Área da Profissional</Text>

          <Text style={styles.subtitulo}>Acesso restrito</Text>

          <TextInput
            style={styles.input}
            placeholder="Usuário"
            value={usuario}
            onChangeText={setUsuario}
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            placeholder="Senha"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
          />
          <TouchableOpacity
            style={styles.botaoEntrar}
            onPress={entrar}
          >
            <Text style={styles.textoBotao}> Entrar </Text>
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
    textAlign: 'center',
    fontFamily: 'sans-serif-medium',
    marginBottom: 15,
  },
  subtitulo: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 30,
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
    marginTop: 30,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});