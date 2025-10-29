import { useRoute } from '@react-navigation/native';
import * as Print from 'expo-print';
import React, { useEffect, useRef, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import DropDownPicker from 'react-native-dropdown-picker';

import ModalAlert from "./ModalAlert";


const Registro = ()=>{
    const route = useRoute();
    const { apiUrl } = route.params as { apiUrl: string };

    const [showError, setShowError] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const [nombre,setNombre] = useState('');
    const [telefono, setTelefono] = useState('');
    const [marca,setMarca] = useState('');
    const [modelo,setModelo] = useState('');
    const [color,setColor] = useState('');
    const [placas,setPlacas] = useState('');
    const [isSending, setIsSending] = useState(false);
    const [estatusPago, setEstatusPago] = useState('NO PAGADO');
    const [estatusVehiculo, setEstatusVehiculo] = useState('ACTIVO');
    const [proceso, setProceso] = useState('EN ESPERA');

    const telefonoRef = useRef<TextInput>(null);
    const marcaRef = useRef<TextInput>(null);
    const modeloRef = useRef<TextInput>(null);
    const colorRef = useRef<TextInput>(null);
    const placasRef = useRef<TextInput>(null);
    const servicioRef = useRef<TextInput>(null);

    const [open, setOpen] = useState(false);
    const [servicio,setServicio]= useState<string | null>(null);
    const [items, setItems] = useState<{ label: string; value: string }[]>([]);
    const [precio, setPrecio] = useState('');
    const [listaServicios, setListaServicios] = useState<{ servicio: string; precio: string }[]>([]);
    
    const [colaborador, setColaborador] = useState<string | null>(null);
    const [items2, setItems2] = useState<{ label: string; value: string }[]>([]);
    const [open2, setOpen2] = useState(false);

    

    useEffect(()=>{
        const fetchServicios = async () => {
            try {
                const response = await fetch(`${apiUrl}/obtener_servicios.php`,{
                    method: "GET",
                    headers: { "content-type": "application/json" },
                });
                const data = await response.json();
                console.log(data);
                setListaServicios(data);

                const itemsFormateados =  await data.map((item: any) => ({
                    label: `${item.servicio} - ${item.precio}`,
                    value: item.servicio,
                   })).filter((item: any, index: any, self: any)=>
                    index === self.findIndex((t: any) => t.value === item.value)
                );

                setItems(itemsFormateados);
            }catch(err){
                console.error(err)
            }
        // setClientes(datos);
        };
        fetchServicios();
    },[]);
    useEffect(()=>{
        if(servicio){
            const servicioSeleccionado = listaServicios.find(item => item.servicio === servicio);
            if(servicioSeleccionado){
                setPrecio(servicioSeleccionado.precio);
            }
        }
    }, [servicio]);


    //Para obtener listado de colaboradores
    useEffect(()=>{
        const fetchColaboradores = async () => {
            try {
                const response = await fetch(`${apiUrl}/obtener_colaboradores.php`,{
                    method: "GET",
                    headers: { "content-type": "application/json" },
                });
                const data = await response.json();
                console.log(data);

                const itemsFormateados =  await data.map((item: any) => ({
                    label: `${item.nombre}`,
                    value: item.nombre,
                   })).filter((item: any, index: any, self: any)=>
                    index === self.findIndex((t: any) => t.value === item.value)
                );

                setItems2(itemsFormateados);
            }catch(err){
                console.error(err)
            }
        // setClientes(datos);
        };
        fetchColaboradores();
    },[]);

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
    
    const handleRegistro = async()=>{
        if( nombre == '' || telefono == '' || marca == '' || modelo == '' || color == '' || placas == '' || servicio == ''){
            setShowError(true);
            setErrorMsg('Es necesario llenar todos los campos');
            return;
        }

        const fechaRegistro = obtenerFecha();

        setIsSending(true);
        const registro={
            nombre: nombre.toUpperCase(),
            telefono,
            marca,
            modelo,
            color,
            placas: placas.slice(-4),
            servicio,
            precio,
            estatusPago,
            proceso,
            estatusVehiculo,
            colaborador,
            fechaRegistro,
            mensaje: `Hola ${nombre.slice(0, nombre.indexOf(" "))}! Gracias por elegirnos. Te notificaremos los avances de tu vehiculo por este medio.`,
            telefonoLada:`521${telefono}`
        }
        console.log(registro.mensaje,registro.telefonoLada);
        try {
            const response = await fetch(`${apiUrl}/registro_cliente.php`,{
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(registro),
            });
            const data = await response.json();
            if (data.success) {
                setErrorMsg("Registro enviado exitosamente");
            } else {
                setErrorMsg(data.message || "Error desconocido");
            }
            setShowError(true);
        } catch (error) {
            console.error("Error al enviar el registro:", error);
            setErrorMsg("Error al enviar el registro");
            setShowError(true);
        } finally{
            setIsSending(false);
        }

        generarTicketPDF(registro); //PARA GENERAR TICKET!!!

        setNombre('');
        setTelefono('');
        setMarca('');
        setModelo('');
        setColor('');
        setPlacas('');
        setServicio('');
        setPrecio('');
        setIsSending(false);
    }

    const generarTicketPDF = async (registro: any)=>{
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
                    <div class="titulo">Ticket de Registro</div>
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
                    <div class="item">Fecha de Registro: ${registro.fechaRegistro}</div>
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

    

    return(
        <ScrollView>
        <View style={styles.content}>
            <View style={styles.container}>
                <Text style={styles.titulo}>Ingreso Vehiculo</Text>

                <View style={styles.containerForm}>   
                    <Text style={styles.subtitulo}>DATOS DE CLIENTE</Text>

                    <Text style={styles.inputText}>Nombre</Text>
                    <TextInput style={styles.intput} placeholder="Ingrese nombre de cliente..."
                        placeholderTextColor={"#666"}
                        value={nombre} 
                        onChangeText={setNombre}
                        autoCapitalize="words"
                        returnKeyType="next"
                        onSubmitEditing={() => telefonoRef.current?.focus()}
                        blurOnSubmit={false}
                    ></TextInput>
                    <Text style={styles.inputText}>Telefono</Text>
                    <TextInput style={styles.intput} placeholder="Ingrese Telefono de cliente..."
                        placeholderTextColor={"#666"}
                        value={telefono} 
                        onChangeText={setTelefono}
                        keyboardType="numeric"
                        ref={telefonoRef}
                        returnKeyType="next"
                        onSubmitEditing={() => marcaRef.current?.focus()}
                        blurOnSubmit={false}
                    ></TextInput>
                </View>    

                <View style={styles.containerForm}>
                    <Text style={styles.subtitulo}>DATOS DE VEHICULO</Text>

                    <View style={styles.inpuContainer}>
                    <View style={styles.inputView}>
                    <Text style={styles.inputText}>Marca</Text>
                    <TextInput style={styles.intput}
                        value={marca} 
                        onChangeText={setMarca}
                        autoCapitalize="characters"
                        placeholder={"Marca"}
                        ref={marcaRef}
                        returnKeyType="next"
                        onSubmitEditing={() => modeloRef.current?.focus()}
                        blurOnSubmit={false}
                    ></TextInput>
                    </View>

                    <View style={styles.inputView}>
                    <Text style={styles.inputText}>Modelo</Text>
                    <TextInput style={styles.intput}
                        value={modelo} 
                        onChangeText={setModelo}
                        autoCapitalize="characters"
                        placeholder={"Modelo"}
                        ref={modeloRef}
                        returnKeyType="next"
                        onSubmitEditing={() => colorRef.current?.focus()}
                        blurOnSubmit={false}
                    ></TextInput>
                    </View>
                    </View>

                    <View style={styles.inpuContainer}>
                    <View style={styles.inputView}>
                    <Text style={styles.inputText}>Color</Text>
                    <TextInput style={styles.intput}
                        value={color} 
                        onChangeText={setColor}
                        autoCapitalize="characters"
                        placeholder={"Color"}
                        ref={colorRef}
                        returnKeyType="next"
                        onSubmitEditing={() => placasRef.current?.focus()}
                        blurOnSubmit={false}
                    ></TextInput>
                    </View>

                    <View style={styles.inputView}>
                    <Text style={styles.inputText}>Placas</Text>
                    <TextInput style={styles.intput}
                        value={placas} 
                        onChangeText={setPlacas}
                        autoCapitalize="characters"
                        placeholder={"Placas"}
                        ref={placasRef}
                    ></TextInput>
                    </View>
                    </View>
                    
                    <View style={[styles.inpuContainer, {marginBottom: 20}]}>
                        <View style={[styles.inputView, {position: 'relative', zIndex: 1000}]}>
                        <Text style={styles.inputText}>Servicio</Text>
                        <DropDownPicker 
                            open={open}
                            value={servicio}
                            items={items}
                            setOpen={setOpen}
                            setValue={setServicio}
                            containerStyle={{ height: 40, zIndex: 3000 }}
                            style={styles.optionPicker}
                            dropDownContainerStyle={{ zIndex: 2000 }}
                            placeholderStyle={{ color: '#000' }}
                            placeholder='Servicio'
                            textStyle={{fontSize: 14}}
                            zIndex={3000}
                            zIndexInverse={1000}
                        />
                        </View>

                        <View style={styles.inputView}>
                        <Text style={styles.inputText}>Precio:</Text>
                        <TextInput style={styles.intput}
                            value={precio} 
                            autoCapitalize="characters"
                            placeholder={"Precio"}
                            ref={servicioRef}
                        ></TextInput>
                        </View>
                    </View>
                </View>

                <View style={[styles.containerForm, {height: 100, position: 'relative', zIndex: 50}]}>
                    <Text style={styles.subtitulo}>COLABORADOR ENCARGADO</Text>
                    <View style={[styles.inputView, {position: 'relative', zIndex: 50}]}>
                        <DropDownPicker 
                            open={open2}
                            value={colaborador}
                            items={items2}
                            setOpen={setOpen2}
                            setValue={setColaborador}
                            containerStyle={{ height: 10, padding: 0, zIndex: 50 }}
                            style={styles.optionPicker}
                            placeholderStyle={{ color: '#000', margin:0 }}
                            placeholder='Seleccione Colaborador Encargado'
                            textStyle={{fontSize: 14}}
                            zIndex={50}
                            zIndexInverse={25}
                        />
                    </View>
                </View>

                <TouchableOpacity style={[styles.boton, isSending &&{backgroundColor:"#999"}]}
                onPress={handleRegistro} disabled={isSending}
                ><Text style={styles.botonText}>Registrar</Text></TouchableOpacity>
            </View>
        </View>
        <ModalAlert
            visible={showError}
            onClose={() => setShowError(false)}
            message={errorMsg}/>
        </ScrollView>

        
    );
}

export default Registro;

const styles = StyleSheet.create({
    content:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        marginVertical: 25,
    },
    container:{
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#666",
        borderRadius: 35,
        width: "70%",
        padding: 25,
        backgroundColor: '#e2e2e2',
    },
    containerForm:{
        borderWidth: 1,
        borderColor: "#666",
        borderRadius: 15,
        width: "75%",
        padding: 20,
        margin: 15,
        alignItems: "center"
    },
    titulo:{
        fontSize: 27,
        fontWeight: 600,
        margin: 5,
        marginBottom: 18,
        color: "#000",
    },
    subtitulo:{
        position: "absolute",
        top: -12,
        fontSize: 18,
        paddingHorizontal: 10,
        backgroundColor: "#e2e2e2",
        textAlign: "center",
        color: "#222"
    },
    inpuContainer:{
        flexDirection: "row",
        width: "90%",
    },
    inputView:{
        width: "52%",
    },
    inputText:{
        alignSelf: "flex-start",
        marginLeft: "5%",
    },
    intput:{
        borderWidth: 1,
        borderColor: "#666",
        borderRadius: 5,
        margin: 3,
        textAlign: "center",
        fontSize: 18,
        width: "90%",
        backgroundColor: "#e9e9e9",
        paddingHorizontal: 5,
        paddingVertical: 2,
    },
    boton:{
        backgroundColor: "#188ae3",
        paddingVertical: 10,
        paddingHorizontal: 50,
        color: "#fff",
        fontSize: 20,
        fontFamily: "sans-serif",
        borderRadius: 7,
    },
    botonText:{
        color: "#fff",
        fontSize: 20,
        fontFamily: "sans-serif",
    },
    optionPicker:{
        borderWidth: 1,
        borderColor: "#666",
        borderRadius: 5,
        margin: 3,
        textAlign: "center",
        fontSize: 18,
        width: "90%",
        paddingHorizontal: 5,
        paddingVertical: 2,
        backgroundColor: "#e9e9e9",
    },
})