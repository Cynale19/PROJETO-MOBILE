import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

import AgendaProfissional from './AgendaProfissional';
import AgendaDia from './AgendadoDia';
import BloquearHorario from './BloquearHorario';
import HistoricoAgendamentos from './HistoricoAgendamentos';
import BloquearDia from './BloquearDia';

const Drawer = createDrawerNavigator();

export default function AgendaProfissionalDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#F6E7E7' },
        headerTintColor: '#c85c8e',
        drawerStyle: { backgroundColor: '#F6E7E7' },
        drawerActiveTintColor: '#c85c8e',
        drawerInactiveTintColor: '#4a0d35',
      }}
    >
      <Drawer.Screen
        name="AgendaProfissional"
        component={AgendaProfissional}
        options={{
          title: 'Agenda da Profissional',
          drawerLabel: 'Agenda principal',
        }}
      />
      <Drawer.Screen
        name="AgendadoDia"
        component={AgendaDia}
        options={{
          title: 'Agenda por Dia',
          drawerLabel: 'Agenda por dia',
        }}
      />
      <Drawer.Screen
        name="BloquearHorario"
        component={BloquearHorario}
        options={{
          title: 'Bloquear Horário',
          drawerLabel: 'Bloquear horário',
        }}
      />
      <Drawer.Screen
        name="BloquearDia"
        component={BloquearDia}
        options={{
          title: 'Bloquear Dia',
          drawerLabel: 'Bloquear dia',
        }}
      />
      <Drawer.Screen
        name="HistoricoAgendamentos"
        component={HistoricoAgendamentos}
        options={{
          title: 'Histórico',
          drawerLabel: 'Histórico',
        }}
      />
    </Drawer.Navigator>
  );
}