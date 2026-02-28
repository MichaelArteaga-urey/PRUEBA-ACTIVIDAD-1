
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import React from 'react';


import InicioScreens from '../screens/InicioScreens';
import HistorialScreens from '../screens/HistorialScreens';
import PerfilScreens from '../screens/PerfilScreens';
import MisproductosScreens from '../screens/MisproductosScreens';

const Tab = createBottomTabNavigator();

export function MyTabs() {
  return (
  
      <Tab.Navigator> 
        <Tab.Screen name="Inicio" component={InicioScreens}/>
        <Tab.Screen name="Historial" component={HistorialScreens}/>
        <Tab.Screen name="Perfil" component={PerfilScreens}/>
        <Tab.Screen name="Mis productos" component={MisproductosScreens}/>
      </Tab.Navigator>
    
  );
}
