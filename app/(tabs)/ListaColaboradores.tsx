import { useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import ModalAñadir from './ModalAñadir';

import Entypo from '@expo/vector-icons/Entypo';



const ListaColaboradores = ()=>{
    const route = useRoute();
    const { apiUrl } = route.params as { apiUrl: string };
    
    const [colaboradores, setColaboradores] = useState<any[]>([]);
    const [eliminarVisible, setEliminarVisible] = useState(false);
    const [colaboradorSeleccionado, setColaboradorSeleccionado] = useState<any>(null);
    const [agregarVisible, setAgregarVisible] = useState(false);


    const eliminarColaborador = async (id: string) => {
        try {
            const response = await fetch(`${apiUrl}/eliminar_colaborador.php`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ id }),
            });

            if (response.ok) {
                const data = await response.json();
                console.log("Colaborador eliminado:", data);
                // Actualiza la lista de colaboradores después de eliminar
                setColaboradores(colaboradores.filter((colaborador) => colaborador.telefono !== id));
            } else {
                console.error("Error al eliminar colaborador:", response.statusText);
            }
        } catch (error) {
            console.error("Error al eliminar colaborador:", error);
        }
    };

    const ModalEliminar = ({ visible, onClose, colaborador }: { visible: boolean; onClose: () => void; colaborador?: any }) => (
        <Modal
            animationType="none"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.modalContainer}>
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <Text style={styles.modalText}>¿Estás seguro de eliminar a {colaborador?.nombre}?</Text>
                        <View style={{ flexDirection: 'row', justifyContent: 'center', width: '100%' }}>
                            <TouchableOpacity
                                style={[styles.button, styles.buttonEliminar]}
                                onPress={() => {
                                    eliminarColaborador(colaborador?.telefono);
                                    onClose();
                                }}
                            >
                                <Text style={styles.textStyle}>Eliminar</Text>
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

    const refreshColaboradores = () => {
        obtenerColaboradores();
    };
    
    const obtenerColaboradores = async () => {
        try {
            const response = await fetch(`${apiUrl}/obtener_colaboradores.php`);
            const data = await response.json();
            setColaboradores(data);
        } catch (error) {
            console.error("Error al obtener colaboradores:", error);
        }
    };

    useEffect(() => {
        obtenerColaboradores();
    }, []);

    return (
        <ScrollView 
        style={{flex: 1, backgroundColor: '#f5f5f5'}} 
        contentContainerStyle={{flexGrow: 1, justifyContent: 'center', alignItems: 'center'}}
        >
            <View style={styles.content}>
            <View style={styles.header}>
                <Text style={styles.title}>Lista de Colaboradores</Text>
            </View>
            <View style={styles.container}>
                <View style={[styles.item]}>
                        <Text style={[styles.nombre, styles.listText, styles.encabezadoColumnas]}>NOMBRE</Text>
                        <Text style={[styles.telefono, styles.listText, styles.encabezadoColumnas]}>TELEFONO</Text>
                        <Text style={[styles.domicilio, styles.listText, styles.encabezadoColumnas]}>DOMICILIO</Text>
                        <Text style={[styles.eliminar, styles.listText, styles.encabezadoColumnas]}></Text>
                </View>
                {colaboradores.map((colaborador, index) => (
                    <View key={index} style={styles.item}>
                        <Text style={[styles.nombre, styles.listText]}>{colaborador.nombre}</Text>
                        <Text style={[styles.telefono, styles.listText]}>{colaborador.telefono}</Text>
                        <Text style={[styles.domicilio, styles.listText]}>{colaborador.domicilio}</Text>
                        <TouchableOpacity onPress={() => {
                            setColaboradorSeleccionado(colaborador);
                            setEliminarVisible(true);
                        }} style={[styles.eliminar]}><Text style={styles.eliminarText}>Eliminar</Text></TouchableOpacity>
                    </View>
                ))}
            </View>
            </View>

            <TouchableOpacity style={styles.buttonAgregar} onPress={() => setAgregarVisible(true)}>
                <Text style={styles.textAgregar}><Entypo name="plus" size={24} color="black" /> Add</Text>
            </TouchableOpacity>

            <ModalEliminar 
                visible={eliminarVisible} 
                onClose={() => setEliminarVisible(false)} 
                colaborador={colaboradorSeleccionado}
            />

            <ModalAñadir 
                visible={agregarVisible} 
                onClose={() => setAgregarVisible(false)} 
                onRefresh={refreshColaboradores}
                apiUrl = {apiUrl} 
            />

        </ScrollView>
    );
}

export default ListaColaboradores;

const styles = StyleSheet.create({
    content:{
        flex: 1,
        width: '100%',
        padding: 20,
        backgroundColor: '#f5f5f5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    header:{
        borderBottomWidth: 1,
        borderBottomColor: '#666',
        width: '80%',
        paddingVertical: 7,
        marginBottom: 12,
    },
    title:{
        textAlign: 'center',
        fontSize: 25,
        fontWeight: 'bold',
    },
    container:{
        width: '80%',
    },
    item:{
        width: '100%',
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderColor: '#ccc',
        paddingVertical: 8,

    },
    encabezadoColumnas:{
        fontWeight: 'bold',
        color: '#333',
        fontSize: 18,
    },
    listText:{
        textAlign: 'center',
        fontSize: 16,
    },
    nombre:{
        flex: 7,
    },
    telefono:{
        flex: 7,
    },
    domicilio:{
        flex: 14,
    },
    eliminar:{
        flex: 2,
    },
    eliminarText:{
        fontSize: 13,
        color: '#ff0000',
    },

    buttonAgregar:{
        position: 'absolute',
        top: "1%",
        right: "2%",
        backgroundColor: '#ccc',
        borderRadius: 15,
        paddingVertical: 30,
        paddingHorizontal: 20,
        marginTop: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    textAgregar:{
        fontSize: 22,
        fontWeight: 500,
        fontFamily: 'arial',
    },


    modalContainer:{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: "#00000033",
    },
    centeredView: {
        width: '40%',
        height: 150,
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
        fontSize: 16,
        textAlign: 'center',
        fontWeight: '300',
        color: '#222',
        marginTop: 30,
    },
    button:{
        backgroundColor: '#007BFF',
        borderRadius: 5,
        paddingVertical: 7,
        paddingHorizontal: 14,
        marginTop: 30,
        marginHorizontal: 25,
    },
    buttonText:{
        color: '#fff',
        fontWeight: '500',
        fontSize: 19,
    },
    buttonEliminar:{
        backgroundColor: '#ff0000',
    },
    buttonCancel:{},
    textStyle:{
        fontSize: 17,
        color: '#fff',
    },
})