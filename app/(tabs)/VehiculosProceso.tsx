import { useFocusEffect, useRoute } from '@react-navigation/native';
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import ModalErrorLogin from './ModalAlert';
import ModalProcesos from './ModalProcesos';

import Entypo from '@expo/vector-icons/Entypo';




const VehiculosProceso = ()=>{
    const route = useRoute();
    const { apiUrl } = route.params as { apiUrl: string };

    const [procesos, setProcesos] = useState([]);
    const [vehiculos, setVehiculos] = useState([]);
    const [visible, setVisible] = useState(false);
    const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
    const [vehiculoID, setVehiculoID] = useState("");
    const [vehiculoModelo, setVehiculoModelo] = useState("");
    const [vehiculoMarca, setVehiculoMarca] = useState("");
    const [showError, setShowError] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const CardVehiculo = ({ vehiculo, color }: { vehiculo: any, color: any }) => (
        <View style={[styles.card, color]}>
            <View style={styles.cardTituloView}>
                <Text style={styles.cardTitulo}>{vehiculo.client_name}</Text>
            </View>
            <View style={styles.cardSubTituloView}>
                <Text style={styles.cardSubTitulo}>{vehiculo.marca_vehiculo} {vehiculo.modelo_vehiculo} {vehiculo.color_vehiculo}</Text>
            </View>
            <Text style={styles.cardText}>Placas: {vehiculo.placas_vehiculo}  |  Telefono: {vehiculo.client_id}</Text>
            <Text style={styles.cardText}>Servicio: {vehiculo.servicio}</Text>
            <Text style={styles.cardText}>Colaborador: {vehiculo.colaborador}</Text>

            <View style={{width: "100%", alignItems: "center", marginTop: 10}}>
                <TouchableOpacity style={styles.botonProceso}>
                    <Text style={styles.botonTexto} onPress={() => {
                            setVisible(true);
                            setVehiculoID(vehiculo.client_id);
                            setVehiculoModelo(vehiculo.modelo_vehiculo);
                            setVehiculoMarca(vehiculo.marca_vehiculo);
                        }}>Siguiente Proceso</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.expandButton}>
                <TouchableOpacity onPress={() => toggleItem(vehiculo.client_id)}>
                    <Entypo name={expandedItems[vehiculo.client_id] ? "chevron-up" : "chevron-down"} size={25} color="#555" />
                </TouchableOpacity>
            </View>
            {expandedItems[vehiculo.client_id] && (
                <View style={styles.expandedContent}>
                    <Text style={styles.cardText}>Fecha de Ingreso: {vehiculo.fecha_registro.slice(0,10)}</Text>
                    <Text style={styles.cardText}>Hora de Ingreso: {vehiculo.fecha_registro.slice(11,16)}</Text>
                    <Text style={styles.cardText}>Estatus de Pago: {
                        vehiculo.estatus_pago === 'PAGADO' ?
                        <Text style={{color: "green"}}>{vehiculo.estatus_pago}</Text> :
                        <Text style={{color: "red"}}>{vehiculo.estatus_pago}</Text>
                        }</Text>    

                    <Text style={[styles.cardText, {marginTop: 12, textAlign: 'center'}]}>PROCESO: {vehiculo.proceso}</Text>

                    
                </View>
            )}

        </View>
    );
    const filtrarPorProceso = (proceso: string) => {
        return vehiculos.filter((item: any) => item.proceso === proceso);
    };

    const refreshVehiculos = () =>{
        obtenerVehiculos();
    };
    
    const obtenerVehiculos = async () => {
            try {
                const response = await fetch(`${apiUrl}/obtener_vehiculos.php`);
                const data = await response.json();
                setVehiculos(data);
            } catch (error) {
                setErrorMsg("Error al obtener vehículos: " + error);
                setShowError(true);
            }
        };
    
    useFocusEffect(
    React.useCallback(() => {
        obtenerVehiculos();
    },[])
    );

    const toggleItem = (client_id: string) => {
        setExpandedItems(prev => ({
            ...prev,
            [client_id]: !prev[client_id]
        }));
    };

    return(
        <>
        <ScrollView style={styles.scrollContent} horizontal={true}  showsHorizontalScrollIndicator={false}>
        <View style={styles.content}>
            <View style={[styles.seccionProceso, {borderColor: "#f30b0b"}]}>
                <Text style={styles.seccionTitulo}>EN ESPERA</Text>
                <ScrollView style={{marginVertical: 15}} showsVerticalScrollIndicator={false}>
                    {filtrarPorProceso('EN ESPERA').map((vehiculo, index) => (
                        <CardVehiculo key={index} vehiculo={vehiculo} color={{borderColor: "#f30b0b", backgroundColor: "#f30b0b05"}} />
                    ))}
                </ScrollView>
            </View>
            <View style={[styles.seccionProceso, {borderColor: "#2bea08"}]}>
                <Text style={styles.seccionTitulo}>EN LAVADO</Text>
                <ScrollView style={{marginVertical: 15}} showsVerticalScrollIndicator={false}>
                    {filtrarPorProceso('EN LAVADO').map((vehiculo, index) => (
                        <CardVehiculo key={index} vehiculo={vehiculo} color={{borderColor: "#2bea08", backgroundColor: "#2bea0810"}} />
                    ))}
                </ScrollView>
            </View>
            <View style={[styles.seccionProceso, {borderColor: "#2bea08"}]}>
                <Text style={styles.seccionTitulo}>EN ASPIRADO</Text>
                <ScrollView style={{marginVertical: 15}} showsVerticalScrollIndicator={false}>
                    {filtrarPorProceso('EN ASPIRADO').map((vehiculo, index) => (
                        <CardVehiculo key={index} vehiculo={vehiculo} color={{borderColor: "#2bea08", backgroundColor: "#2bea0810"}} />
                    ))}
                </ScrollView>
            </View>
            <View style={[styles.seccionProceso, {borderColor: "#2bea08"}]}>
                <Text style={styles.seccionTitulo}>EN DETALLADO</Text>
                <ScrollView style={{marginVertical: 15}} showsVerticalScrollIndicator={false}>
                    {filtrarPorProceso('EN DETALLADO').map((vehiculo, index) => (
                        <CardVehiculo key={index} vehiculo={vehiculo} color={{borderColor: "#2bea08", backgroundColor: "#2bea0810"}} />
                    ))}
                </ScrollView>
            </View>
            <View style={[styles.seccionProceso, {borderColor: "#2bea08"}]}>
                <Text style={styles.seccionTitulo}>EN ENCERADO</Text>
                <ScrollView style={{marginVertical: 15}} showsVerticalScrollIndicator={false}>
                    {filtrarPorProceso('EN ENCERADO').map((vehiculo, index) => (
                        <CardVehiculo key={index} vehiculo={vehiculo} color={{borderColor: "#2bea08", backgroundColor: "#2bea0810"}} />
                    ))}
                </ScrollView>
            </View>
            <View style={[styles.seccionProceso, {borderColor: "#2bea08"}]}>
                <Text style={styles.seccionTitulo}>EN SECADO</Text>
                <ScrollView style={{marginVertical: 15}} showsVerticalScrollIndicator={false}>
                    {filtrarPorProceso('EN SECADO').map((vehiculo, index) => (
                        <CardVehiculo key={index} vehiculo={vehiculo} color={{borderColor: "#2bea08", backgroundColor: "#2bea0810"}} />
                    ))}
                </ScrollView>
            </View>
        </View>
        </ScrollView>
        
        <ModalProcesos 
        visible={visible} 
        onClose={() =>{ 
            setVisible(false);
            obtenerVehiculos();
        }} 
        vehiculoID={vehiculoID}
        vehiculoModelo={vehiculoModelo}
        vehiculoMarca={vehiculoMarca}
        onProcesoActualizado={refreshVehiculos}
        apiUrl = {apiUrl}
        />

        <ModalErrorLogin
                visible={showError}
                onClose={() => setShowError(false)}
                message={errorMsg}/>
        </>
    )
}
export default VehiculosProceso;

const styles = StyleSheet.create({
    content:{
        width: "auto",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        backgroundColor: "#f7f7f7",
    },
    scrollContent:{
        flex: 1,    
        flexDirection: "row",
        backgroundColor: "#f7f7f7",
    },
    seccionProceso: {
        height: "85%",
        width: 390,
        borderWidth: 1,
        borderColor: "#000",
        borderRadius: 20,
        margin: 30,
        alignItems: "center",
    },
    seccionTitulo:{
        fontFamily: "sans-serif",
        position: "absolute",
        top: -10,
        fontSize: 20,
        paddingHorizontal: 10,
        backgroundColor: "#f7f7f7",
        textAlign: "center",
        color: "#222"
    },
    card:{
        width: 330,
        backgroundColor: "#fff",
        borderWidth: 1,
        borderRadius: 15,
        padding: 15,
        paddingVertical: 15,
        paddingBottom: 5,
        marginTop: 30,
        justifyContent: "center",
        alignItems: "flex-start",
    },
    cardTituloView:{
        width: "100%",
        marginBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#ccc",
        paddingBottom: 5,
    },
    cardTitulo:{
        textAlign: "center",
        fontSize: 18,
    },
    cardSubTituloView:{
        marginBottom: 10,
        width: "100%",
        alignItems: "center",
    },
    cardSubTitulo:{
        width: "auto",
        borderBottomWidth: 1,
        borderBottomColor: "#bbb",
        paddingHorizontal: 10,
        paddingBottom: 5, 
        fontSize: 16,
    },
    cardText:{
        fontSize: 16,
        color: "#444",
        marginBottom: 3,
    },
    expandButton: {
        width: "100%", 
        alignItems: "center", 
        borderTopWidth: 1, 
        borderTopColor: "#aaa", 
        marginTop: 10,
    },
    expandedContent:{
        marginBottom: 10,
        width: "100%",
    },
    botonProceso: {
        backgroundColor: "#007BFF",
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
        marginTop: 10,
    },
    botonTexto: {
        color: "#fff",
        fontSize: 16,
    },
})