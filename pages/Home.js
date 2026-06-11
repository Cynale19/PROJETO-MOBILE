import React from 'react';

import {Text,TouchableOpacity,StyleSheet,Image,SafeAreaView,ScrollView} from 'react-native';

import { MaterialIcons } from '@expo/vector-icons';

export default function Home({ navigation, clienteLogado, sairDaConta }) {
  const sair = async () => {
    await sairDaConta();
    navigation.navigate('Home');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Image source={require('../assets/logo.png')} style={styles.logo} />

        {!clienteLogado && (
          <>
            <TouchableOpacity
              style={styles.botaoEntrar}
              onPress={() => navigation.navigate('Login')}
            >
              <MaterialIcons name="login" size={28} color="#fff" />
              <Text style={styles.textoBotao}>Entrar na minha conta</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoCadastro}
              onPress={() => navigation.navigate('Cadastro')}
            >
              <MaterialIcons name="person-add" size={28} color="#fff" />
              <Text style={styles.textoBotao}>Cadastrar cliente</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoServico}
              onPress={() => navigation.navigate('Servicos')}
            >
              <MaterialIcons name="spa" size={28} color="#fff" />
              <Text style={styles.textoBotao}>Ver serviços sem cadastro</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoProfissional}
              onPress={() => navigation.navigate('LoginProfissional')}
            >
              <MaterialIcons name="lock" size={28} color="#fff" />
              <Text style={styles.textoBotao}>Área da profissional</Text>
            </TouchableOpacity>
          </>
        )}

        {clienteLogado && (
          <>
            <Text style={styles.bemVinda}>Olá, {clienteLogado.nome}</Text>

            <TouchableOpacity
              style={styles.botaoEntrar}
              onPress={() => navigation.navigate('Agendamento')}
            >
              <MaterialIcons name="calendar-today" size={28} color="#fff" />
              <Text style={styles.textoBotao}>Agendar horário</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoCadastro}
              onPress={() => navigation.navigate('MeusAgendamentos')}
            >
              <MaterialIcons name="assignment" size={28} color="#fff" />
              <Text style={styles.textoBotao}>Meus agendamentos</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.botaoSair} onPress={sair}>
              <MaterialIcons name="logout" size={24} color="#fff" />
              <Text style={styles.textoBotao}>Sair da conta</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6E7E7' },

  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: '6%',
    paddingVertical: 25,
    backgroundColor: '#F6E7E7',
  },
  logo: {
    width: '95%',
    height: 150,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 55,
  },
  bemVinda: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#c85c8e',
    marginBottom: 30,
    textAlign: 'center',
    fontFamily: 'sans-serif-medium',
  },
  botaoEntrar: {
    backgroundColor: '#c85c8e',
    padding: 18,
    borderRadius: 20,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  botaoCadastro: {
    backgroundColor: '#e07ba7',
    padding: 18,
    borderRadius: 20,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  botaoServico: {
    backgroundColor: '#c85c8e',
    padding: 18,
    borderRadius: 20,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  botaoProfissional: {
    backgroundColor: '#e07ba7',
    padding: 18,
    borderRadius: 20,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  botaoSair: {
    backgroundColor: '#e07ba7',
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    fontFamily: 'sans-serif-medium',
  },
});