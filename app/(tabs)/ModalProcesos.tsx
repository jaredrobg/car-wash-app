import React, { useEffect, useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ModalErrorLogin from './ModalAlert';

type Props = {
  visible: boolean;
  onClose: () => void;
  vehiculoID?: string;
  vehiculoModelo?: string;
  vehiculoMarca?: string;
  onProcesoActualizado:() => void;
  apiUrl: string;
};

export default function ModalProcesos({ visible, onClose, vehiculoID, vehiculoModelo, vehiculoMarca, onProcesoActualizado, apiUrl }: Props) {
    const [procesos, setProcesos] = useState<any>([]);
    const [procesoSeleccionado, setProcesoSeleccionado] = useState<string | null>(null);
    const [showError, setShowError] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    useEffect(() => {
        const obtenerProcesos = async () => {
            try {
                const response = await fetch(`${apiUrl}/obtener_procesos.php`);
                const data = await response.json();
                setProcesos(data);
            } catch (error) {
                setErrorMsg("Error al obtener procesos: " + error);
                setShowError(true);
            }
        }
        obtenerProcesos();
    }, [visible]);
    

    const actualizarProceso = async (id: string, modelo: string, proceso: string, marca: string) => {
      let mensaje;
      if(proceso == 'TERMINADO'){
        mensaje = `¡Gracias por su espera! Es un placer informarle que su vehículo ${marca} ${modelo} está terminado y puede pasar por él. Por favor, realice su pago en caso de no haberlo hecho.`;
      }else{
        mensaje= `Informamos que su vehiculo ${modelo} ha pasado a ${proceso.slice(proceso.indexOf(" ")+1)}`;
      }
        try {
            const datos = {
              id, 
              modelo, 
              proceso,
              mensaje,
              telefonoLada:`521${id}`
            }

            const response = await fetch(`${apiUrl}/actualizar_proceso.php`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datos)
            });
            const data = await response.json();
            onProcesoActualizado();
        } catch (error) {
            setErrorMsg("Error al actualizar proceso: " + error);
            setShowError(true);
        }
    };

  return (
    <Modal
      animationType="none"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={[styles.modalText, { fontWeight: 'bold', fontSize: 20 , marginBottom: 12}]}>Selecciona un Proceso</Text>
              {procesos.map((item: any, index: number) => (
                <TouchableOpacity style={styles.item} key={index} onPress={() => { actualizarProceso(vehiculoID!, vehiculoModelo!, item.proceso, vehiculoMarca!), setProcesoSeleccionado(item.proceso), onClose()}}>
                  <Text style={styles.modalText}>{item.proceso}</Text>
                </TouchableOpacity>
              ))}
          </View>
            <TouchableOpacity style={styles.botonCerrar} onPress={onClose}>
                <Text style={styles.textoBotonCerrar}>X</Text>
            </TouchableOpacity>
        </View>
      </View>
      <ModalErrorLogin
        visible={showError}
        onClose={() => setShowError(false)}
        message={errorMsg}/>

    </Modal>
  );
}

const styles = StyleSheet.create({
    modalContainer:{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: "#00000033",
    },
    centeredView: {
        width: '40%',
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
    },
    button:{
        backgroundColor: '#007BFF',
        borderRadius: 5,
        paddingVertical: 7,
        paddingHorizontal: 14,
        marginTop: 30,
    },
    buttonText:{
        color: '#fff',
        fontWeight: '500',
    },
    item:{
        width: '100%',
        height: 60,
        paddingVertical: 0,
        paddingHorizontal: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#bbb',
        alignContent: 'center',
        justifyContent: 'center',
    },
    botonCerrar: {
        position: 'absolute',
        top: 15,
        right: 15,
        width: 40,
        height: 40,
        borderRadius: "50%",
        backgroundColor: '#ee2211',
        justifyContent: 'center',
        alignItems: 'center',
    },
    textoBotonCerrar: {
        color: '#fff',
        fontWeight: '500',
        fontSize: 17,
    }
});