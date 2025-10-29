import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { createDrawerNavigator } from '@react-navigation/drawer';




import ListaColaboradores from './ListaColaboradores';
import Registro from "./Registro";
import VehiculosProceso from './VehiculosProceso';
import VehiculosTerminados from './VehiculosTerminados';



const Drawer = createDrawerNavigator();

const UserDashboard = ()=>{
    const ApiURL = 'http://192.168.1.8/api';

    return (
        <Drawer.Navigator 
            screenOptions={{
                drawerStyle: {
                    backgroundColor: '#fff',
                    width: 350,
                },
                drawerLabelStyle: {
                    fontSize: 18,
                },
                headerStyle: {
                    backgroundColor: '#4d83c6',
                    height: 80,
                },
                headerTitleStyle:{
                    color: "#000",
                    fontSize: 23,
                }
            }}
            initialRouteName="Registro">
        <Drawer.Screen 
          name="Registro" 
          component={Registro} 
          initialParams={{ apiUrl: ApiURL }} 
          options={{ 
            title: 'Registro',
            drawerIcon: ({color}) => (
                <MaterialIcons name="app-registration" size={24} color={color} />
            )
           }}
        />
        <Drawer.Screen 
          name="VehiculosProceso" 
          component={VehiculosProceso}
          initialParams={{ apiUrl: ApiURL }} 
          options={{ 
            title: 'Vehiculos en Proceso',
            drawerIcon: ({color}) => (
                <>
                    <AntDesign name="car" size={24} color={color} />
                    <MaterialCommunityIcons name="dots-horizontal" size={24} color={color} />
                </>
            )
         }}
        />
        <Drawer.Screen 
          name="VehiculosTerminados" 
          component={VehiculosTerminados}
          initialParams={{ apiUrl: ApiURL }} 
          options={{ 
            title: 'Vehiculos Terminados',
            drawerIcon: ({color}) => (
                <>
                    <AntDesign name="car" size={24} color={color} />
                    <FontAwesome name="check-square-o" size={24} color={color} />
                </>
            )
         }} 
        />
        <Drawer.Screen 
          name="ListaColaboradores" 
          component={ListaColaboradores}
          initialParams={{ apiUrl: ApiURL }}  
          options={{ 
            title: 'Lista de Colaboradores',
            drawerIcon: ({color}) => (
                <>
                    <FontAwesome name="th-list" size={24} color={color} />
                </>
            )
         }} 
        />
      </Drawer.Navigator>
    );
}

export default UserDashboard;