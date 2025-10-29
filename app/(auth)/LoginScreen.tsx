import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import ModalErrorLogin from './../(tabs)/ModalAlert';


type RootStackParamList = {
  Home: undefined;
  UserDashboard: undefined;
};
type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};




function LoginScreen({navigation}: Props) {
    const [username, setUsername] =useState("");
    const [password, setPassword] = useState("");
    const [showError, setShowError] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const handleLogin = async() => {
        const ApiURL = 'http://192.168.1.8/api'
        console.log(username, password);
        try{
            // juridicoduarte.voipsg.com/
            const response  = await fetch(`${ApiURL}/validar.php`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"  
                },
                body: JSON.stringify({
                    username,
                    password
                })
            });
            const data = await response.json();
            // data = {
            //     success: true,
            //     message: "Login successful"
            // }
            if (data.success){
                navigation.navigate(`UserDashboard`);
            } else {
                setErrorMsg(data.message || 'Credenciales incorrectas');
                setShowError(true);
            }
        } catch(error: any){
            console.log(error);
            setErrorMsg(error.message||'Error de conexión en fetch');
            setShowError(true);
        }

        
        setUsername('');
        setPassword('');
        
    }

    return(
        <View style={styles.container}>
            <View style={styles.box}>
                <Image style={styles.image}></Image>
                <TextInput 
                    style={styles.input} 
                    value={username} 
                    onChangeText={setUsername} 
                    autoCapitalize="none"
                    placeholder="Usuario" 
                    ></TextInput>
                <TextInput 
                    style={styles.input} 
                    secureTextEntry={true} 
                    placeholder="Contraseña" 
                    value={password} 
                    onChangeText={setPassword}
                    autoCapitalize="none"
                    ></TextInput>
                <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    <Text style={styles.buttonText}>Ingresar</Text>
                </TouchableOpacity>
            </View>

            <ModalErrorLogin
            visible={showError}
            onClose={() => setShowError(false)}
            message={errorMsg}/>
        </View>
    )
}

export default LoginScreen;

const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f2f6fb',
    },
    box:{
        width: "35%",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        borderWidth: 1,
        borderColor: "#666",
        borderRadius: 30,
    },
    image:{
        width: 150,
        height: 150,
    },
    input:{
        borderWidth: 1,
        borderColor: "#666",
        borderRadius: 7,
        margin: 5,
        textAlign: "center",
        width: "70%",
        height: 45,
        fontSize: 18,
    },
    button:{
        backgroundColor: "#007BFF",
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        marginTop: 10,
    },
    buttonText:{
        color: "#fff",
        fontSize: 16
    }
})