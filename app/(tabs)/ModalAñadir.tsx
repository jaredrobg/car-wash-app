import React, { useState } from 'react';
import { Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import ModalAlert from './ModalAlert';


type Props = {
  visible: boolean;
  onClose: () => void;
  onRefresh: () => void;
  apiUrl: string;
};

const ModalAñadir = ({ visible, onClose, onRefresh, apiUrl }: Props) => {
    const [nombre, setNombre] = useState("");
    const [telefono, setTelefono] = useState("");
    const [domicilio, setDomicilio] = useState("");
    const [codigo, setCodigo] = useState("");
    const [errorMsg, setErrorMsg] = useState("");
    const [showError, setShowError] = useState(false);

    const telefonoRef = React.useRef<TextInput>(null);
    const domicilioRef = React.useRef<TextInput>(null);
    const codigoRef = React.useRef<TextInput>(null);

    const registrarColaborador = async()=>{
        if(nombre == '' || telefono =='' || domicilio == ''){
            setShowError(true);
            setErrorMsg('Es necesario llenar todos los campos');
            return;
        }

        const registro ={
            nombre: nombre.toUpperCase(),
            telefono,
            domicilio,
            codigo: codigo.toUpperCase()
        }
        try {
            const response = await fetch(`${apiUrl}/registro_colaborador.php`,{
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(registro),
            });
            const data = await response.json();
            if (data.success) {
                setErrorMsg("Registro enviado exitosamente");
                onRefresh();
            } else {
                setErrorMsg(data.message || "Error desconocido");
            }
            setShowError(true);
        } catch (error) {
            console.error("Error al enviar el registro:", error);
            setErrorMsg("Error al enviar el registro");
            setShowError(true);
        }
        setCodigo('');
        setNombre('');
        setDomicilio('');
        setTelefono('');
    }

    return(
        <Modal
            animationType="none"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.modalContainer}>
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <View style={styles.containerForm}>   
                            <Text style={styles.subtitulo}>DATOS DE COLABORADOR</Text>
        
                            <Text style={styles.inputText}>Nombre</Text>
                            <TextInput style={styles.intput} placeholder="Ingrese Nombre..."
                                placeholderTextColor={"#666"}
                                value={nombre} 
                                onChangeText={setNombre}
                                autoCapitalize="characters"
                                returnKeyType="next"
                                onSubmitEditing={() => telefonoRef.current?.focus()}
                                blurOnSubmit={false}
                            ></TextInput>
                            <Text style={styles.inputText}>Telefono</Text>
                            <TextInput style={styles.intput} placeholder="Ingrese Telefono..."
                                placeholderTextColor={"#666"}
                                value={telefono} 
                                onChangeText={setTelefono}
                                keyboardType="numeric"
                                ref={telefonoRef}
                                returnKeyType="next"
                                onSubmitEditing={() => domicilioRef.current?.focus()}
                                blurOnSubmit={false}
                            ></TextInput>
                            <Text style={styles.inputText}>Domicilio</Text>
                            <TextInput style={styles.intput} placeholder="Ingrese Domicilio..."
                                placeholderTextColor={"#666"}
                                value={domicilio}
                                onChangeText={setDomicilio}
                                ref={domicilioRef}
                                returnKeyType="next"
                                onSubmitEditing={() => codigoRef.current?.focus()}
                                blurOnSubmit={false}
                            ></TextInput>
                            <Text style={styles.inputText}>Código</Text>
                            <TextInput style={styles.intput} placeholder="Ingrese Código..."
                                placeholderTextColor={"#666"}
                                autoCapitalize='characters'
                                value={codigo}
                                onChangeText={setCodigo}
                                ref={codigoRef}
                                returnKeyType="done"
                                onSubmitEditing={onClose}
                                blurOnSubmit={false}
                            ></TextInput>
                        </View>

                        <TouchableOpacity 
                        style={styles.botonRegistrar}
                        onPress={()=>{
                            registrarColaborador();
                            onClose();
                            }}>
                            <Text style={styles.textoBotonRegistrar}>Registrar</Text>
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity style={styles.botonCerrar} onPress={onClose}>
                        <Text style={styles.textoBotonCerrar}>X</Text>
                    </TouchableOpacity>

                </View>
            </View>

            <ModalAlert
                visible={showError}
                onClose={() => setShowError(false)}
                message={errorMsg}/>
                
        </Modal>
    )
};

export default ModalAñadir;

const styles = StyleSheet.create({
    modalContainer:{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: "#00000033",
    },
    centeredView: {
        width: '70%',
        height: '70%',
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
    containerForm:{
        borderWidth: 1,
        borderColor: "#666",
        borderRadius: 15,
        width: "75%",
        padding: 30,
        margin: 15,
        alignItems: "center"
    },
    subtitulo:{
        position: "absolute",
        top: -12,
        fontSize: 18,
        paddingHorizontal: 10,
        backgroundColor: "#fafafa",
        textAlign: "center",
        color: "#222"
    },
    inputText:{
        alignSelf: "flex-start",
        marginLeft: "5%",
    },
    intput:{
        borderWidth: 1,
        borderColor: "#666",
        borderRadius: 5,
        margin: 10,
        textAlign: "center",
        fontSize: 18,
        width: "90%",
        backgroundColor: "#eEE",
        paddingHorizontal: 5,
        paddingVertical: 7,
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
    },
    botonRegistrar:{
        marginTop: 30,
        backgroundColor: '#667BFF',
        borderRadius: 10,
        paddingVertical: 12,
        paddingHorizontal: 30,
    },
    textoBotonRegistrar:{
        color: '#fff',
        fontSize: 22,
        textAlign: 'center',
    },
});