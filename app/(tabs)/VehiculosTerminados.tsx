import { useFocusEffect, useRoute } from '@react-navigation/native';
import * as Print from 'expo-print';
import React, { useEffect, useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import ModalAlert from './ModalAlert';

import Entypo from '@expo/vector-icons/Entypo';



const VehiculosTerminados = ()=>{
    const route = useRoute();
    const { apiUrl } = route.params as { apiUrl: string };
    
    const [vehiculos, setVehiculos] = useState<any[]>([]);
    const [visible, setVisible] = useState(false);
    const [entregarVisible, setEntregarVisible] = useState(false);
    const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
    const [showError, setShowError] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');   
    const [VehiculoSeleccionado, setVehiculoSeleccionado] = useState<object>({});


    const obtenerFecha = ()=>{
        const ahora = new Date();

        const year = ahora.getFullYear();
        const month = String(ahora.getMonth() + 1).padStart(2, '0'); // Enero = 0
        const day = String(ahora.getDate()).padStart(2, '0');

        const hours = String(ahora.getHours()).padStart(2, '0');
        const minutes = String(ahora.getMinutes()).padStart(2, '0');
        const seconds = String(ahora.getSeconds()).padStart(2, '0');

        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    }

    const generarTicketPDF = async (registro: any)=>{
        const fechaEntrega = obtenerFecha();
        const html =  `
            <html>
                <head>
                    <style>
                        @page { 
                            size: 80mm 150mm; 
                            margin: 5mm;
                        }
                        body{
                            width: 80mm;
                            height: 150mm;
                            margin: 0;
                            font-family: monospace;
                            padding: 15px;
                            font-size: 12px;
                        }
                        .titulo{
                            text-align: center;
                            font-weight: bold;
                            margin-bottom: 10px;
                        }
                        .linea{
                            border-top: 1px dashed #000;
                            margin: 10px 0;
                        }
                        .item{
                            margin: 2px 0; 
                        }
                    </style>
                </head>
                <body>
                    <div class="titulo">Autolavado "Insertar Nombre aqui"</div>
                    <div class="titulo">Ticket de Entrega</div>
                    <div class="linea"></div>
                    <div class="item">Nombre: ${registro.nombre}</div>
                    <div class="item">Telefono: ${registro.telefono}</div>
                    <div class="item">Marca de vehiculo: ${registro.marca}</div>
                    <div class="item">Modelo de vehiculo: ${registro.modelo}</div>
                    <div class="item">Color de vehiculo: ${registro.color}</div>
                    <div class="item">Placas de vehiculo: ${registro.placas}</div>
                    <div class="item">Servicio solicitado: ${registro.servicio}</div>
                    <div class="item">Precio:  ${registro.precio}</div>
                    <div class="item">Estatus: ${registro.estatusPago}</div>
                    <div class="item">Fecha y Hora de Entrega: ${fechaEntrega}</div>
                    <div class="linea"></div>
                    <div class="item">¡Gracias por su visita!</div>

                </body>
            </html>
        `;
        try{
            // const {uri} = await Print.printToFileAsync({html});
            // await Sharing.shareAsync(uri);

            await Print.printAsync({ html }); // Solo para pruebas IMPORTANTE RECORDAR QUITAR ESTO Y DESCOMENTAR LO DE ARRIBA PARA PRODUCCION!!!

        } catch(error){
            setShowError(true);
            setErrorMsg(`Error al generar ticket: ${error}`);
            console.log(`Error al generar ticket: ${error}`);
        }
    }


    const entregarVehiculo = async (vehiculoSelected: any) => {
        try {
            const response = await fetch(`${apiUrl}/vehiculo_entregado.php`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(vehiculoSelected),
            });

            if (response.ok) {
                const data = await response.json();
                console.log("Vehiculo Entregado:", data);
                // Actualiza la lista de colaboradores después de eliminar
                setVehiculos(vehiculos.filter((vehiculo) => vehiculo.client_id !== vehiculoSelected.client_id));
            } else {
                console.error("Error al marcar Entregado:", response.statusText);
            }
        } catch (error) {
            console.error("Error al marcar Entregado:", error);
        }
        generarTicketPDF(vehiculoSelected);
    };


    const ModalEntregar = ({ visible, onClose, vehiculoSeleccionado }: { visible: boolean; onClose: () => void; vehiculoSeleccionado?: any }) => (
    <Modal
            animationType="none"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.modalContainer}>
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <Text style={styles.modalText}>
                            ¿Estás que desea entregar {vehiculoSeleccionado?.marca_vehiculo} {vehiculoSeleccionado?.modelo_vehiculo} {vehiculoSeleccionado?.color_vehiculo} de {vehiculoSeleccionado?.client_name}?
                        </Text>
                        <View style={{ flexDirection: 'row', justifyContent: 'center', width: '100%' }}>
                            <TouchableOpacity
                                style={[styles.button, styles.buttonConfirmar]}
                                onPress={() => {
                                    entregarVehiculo(vehiculoSeleccionado);
                                    onClose();
                                }}
                            >
                                <Text style={styles.textStyle}>Confirmar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.button, styles.buttonCancel]}
                                onPress={onClose}
                            >
                                <Text style={styles.textStyle}>Cancelar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    );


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
                <TouchableOpacity style={styles.botonEntregar}>
                    <Text style={styles.entregarTexto} onPress={() => {
                            if (vehiculo.estatus_pago === 'NO PAGADO') {
                                setShowError(true);
                                setErrorMsg("El vehiculo tiene que estar pagado para poder entregarse"); 
                            }
                            else{
                                setVehiculoSeleccionado({
                                    client_id: vehiculo.client_id,
                                    client_name: vehiculo.client_name,
                                    modelo_vehiculo: vehiculo.modelo_vehiculo,
                                    marca_vehiculo: vehiculo.marca_vehiculo,
                                    color_vehiculo: vehiculo.color_vehiculo,
                                    placas_vehiculo: vehiculo.placas_vehiculo,
                                    estatus_vehiculo: 'INACTIVO'
                                });
                                setEntregarVisible(true);
                            }
                        }}>Entregar</Text>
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

    const filtrarPorEstatus = (estatus: string) => {
        return vehiculos.filter((item: any) => item.estatus_pago === estatus);
    };

    const toggleItem = (client_id: string) => {
        setExpandedItems(prev => ({
            ...prev,
            [client_id]: !prev[client_id]
        }));
    };

    
    useEffect(() => {
        const interval = setInterval(() => {
            obtenerVehiculos();
    }, 10000);

  return () => clearInterval(interval); // limpia el intervalo al desmontar el componente
    }, []);

    const obtenerVehiculos = async () => {
                try {
                    const response = await fetch(`${apiUrl}/obtener_vehiculos_terminados.php`);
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

    return(
        <ScrollView style={{flex:1, backgroundColor: "#f7f7f7"}}showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
            <View style={[styles.seccionProceso, {borderColor: "#f00"}]}>
                <Text style={styles.seccionTitulo}>NO PAGADO</Text>
                <ScrollView style={{marginHorizontal: 15}} horizontal={true} showsHorizontalScrollIndicator={false}>
                    {filtrarPorEstatus('NO PAGADO').map((vehiculo, index) => (
                        <CardVehiculo key={index} vehiculo={vehiculo} color={{borderColor: "#f00"}} />
                    ))}
                </ScrollView>
            </View>
            <View style={[styles.seccionProceso, {borderColor: "#0f0"}]}>
                <Text style={styles.seccionTitulo}>PAGADO</Text>
                <ScrollView style={{marginHorizontal: 15}} horizontal={true} showsHorizontalScrollIndicator={false}>
                    {filtrarPorEstatus('PAGADO').map((vehiculo, index) => (
                        <CardVehiculo key={index} vehiculo={vehiculo} color={{borderColor: "#0f0"}} />
                    ))}
                </ScrollView>
            </View>
            <ModalEntregar 
                visible={entregarVisible} 
                onClose={() => setEntregarVisible(false)} 
                vehiculoSeleccionado={VehiculoSeleccionado}
            />
            <ModalAlert
                visible={showError}
                onClose={()=>setShowError(false)}
                message={errorMsg}
            />
        </View>
        </ScrollView>
    )
}
export default VehiculosTerminados;

const styles = StyleSheet.create({
    content:{
        flex: 1,
        width: "auto",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        backgroundColor: "#f7f7f7",
        paddingVertical: 10,
    },
    seccionProceso: {
        width: "90%",
        borderWidth: 1,
        borderColor: "#000",
        borderRadius: 20,
        margin: 30,
        paddingVertical: 25,
    },
    seccionTitulo:{
        fontFamily: "sans-serif",
        position: "absolute",
        top: -11,
        left: 20,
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
        marginLeft: 30,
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

    botonEntregar:{
        backgroundColor: "#007BFF",
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
        marginTop: 10,
    },
    entregarTexto:{
        color: "#fff",
        fontSize: 16,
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


    modalContainer:{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: "#00000033",
    },
    centeredView: {
        width: '60%',
        height: 200,
        backgroundColor: `#fafafa`,
        borderWidth: 1,
        borderColor: '#999',
        borderRadius: 20,
        margin: "auto",
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    }, 
    modalView:{
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalText:{
        width: '100%',
        fontSize: 19,
        textAlign: 'center',
        fontWeight: '300',
        color: '#222',
        marginTop: 30,
    },
    button:{
        backgroundColor: '#ff0000',
        borderRadius: 5,
        paddingVertical: 7,
        paddingHorizontal: 14,
        marginTop: 30,
        marginHorizontal: 25,
    },
    buttonText:{
        color: '#fff',
        fontWeight: '500',
        fontSize: 20,
    },
    buttonConfirmar:{
        backgroundColor: '#007BFF',
    },
    buttonCancel:{},
    textStyle:{
        fontSize: 17,
        color: '#fff',
    },
})