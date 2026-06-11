import 'react-native-gesture-handler';

import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './pages/Home';
import Login from './pages/Login';
import Cadastro from './pages/Cadastro';
import Servicos from './pages/Servicos';
import Agendamento from './pages/Agendamento';
import MeusAgendamentos from './pages/MeusAgendamentos';
import LoginProfissional from './pages/LoginProfissional';
import AgendaProfissionalDrawer from './pages/AgendaProfissionalDrawer';

const Stack = createNativeStackNavigator();
const DEZ_DIAS = 10 * 24 * 60 * 60 * 1000;

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const [clienteLogado, setClienteLogado] = useState(null);

  useEffect(() => {
    verificarSessao();
    pedirPermissaoNotificacao();
  }, []);

  const pedirPermissaoNotificacao = async () => {
    await Notifications.requestPermissionsAsync();
  };

  const verificarSessao = async () => {
    const sessaoSalva = await AsyncStorage.getItem('sessaoCliente');

    if (!sessaoSalva) return;

    const sessao = JSON.parse(sessaoSalva);

    if (Date.now() < sessao.expiraEm) {
      setClienteLogado(sessao.cliente);
    } else {
      await AsyncStorage.removeItem('sessaoCliente');
      setClienteLogado(null);
    }
  };

  const salvarSessaoCliente = async (cliente) => {
    const sessao = {
      cliente,
      expiraEm: Date.now() + DEZ_DIAS,
    };

    await AsyncStorage.setItem('sessaoCliente', JSON.stringify(sessao));
    setClienteLogado(cliente);
  };

  const sairDaConta = async () => {
    await AsyncStorage.removeItem('sessaoCliente');
    setClienteLogado(null);
  };

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#F6E7E7' },
          headerTintColor: '#c85c8e',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Home" options={{ title: 'Início' }}>
          {(props) => (
            <Home
              {...props}
              clienteLogado={clienteLogado}
              sairDaConta={sairDaConta}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Login" options={{ title: 'Login' }}>
          {(props) => (
            <Login {...props} salvarSessaoCliente={salvarSessaoCliente} />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Cadastro"
          component={Cadastro}
          options={{ title: 'Cadastro' }}
        />

        <Stack.Screen name="Servicos" options={{ title: 'Serviços' }}>
          {(props) => (
            <Servicos {...props} clienteLogado={clienteLogado} />
          )}
        </Stack.Screen>

        <Stack.Screen name="Agendamento" options={{ title: 'Agendamento' }}>
          {(props) => (
            <Agendamento {...props} clienteLogado={clienteLogado} />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="MeusAgendamentos"
          options={{ title: 'Meus Agendamentos' }}
        >
          {(props) => (
            <MeusAgendamentos {...props} clienteLogado={clienteLogado} />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="LoginProfissional"
          component={LoginProfissional}
          options={{ title: 'Área Profissional' }}
        />

        <Stack.Screen
          name="AreaProfissional"
          component={AgendaProfissionalDrawer}
         options={{ title: 'Área Profissional' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}