import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Modal, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';

const RegisterModal = ({ visible, onClose }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useAuth();

  const handleRegister = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor, completa ambos campos.');
      return;
    }
    const { success, message } = await register(email, password);
    if (success) {
      Alert.alert('Éxito', 'Usuario registrado. Ahora puedes iniciar sesión.');
      onClose();
    } else {
      Alert.alert('Error de Registro', message);
    }
  };

  return (
    <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalTitle}>Crear Cuenta</Text>
          <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#888" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
          <TextInput style={styles.input} placeholder="Contraseña" placeholderTextColor="#888" value={password} onChangeText={setPassword} secureTextEntry />
          <Pressable style={styles.button} onPress={handleRegister}><Text style={styles.buttonText}>Registrarse</Text></Pressable>
          <Pressable style={[styles.button, styles.buttonClose]} onPress={onClose}><Text style={styles.buttonText}>Cancelar</Text></Pressable>
        </View>
      </View>
    </Modal>
  );
};

// ... (Estilos idénticos al LoginModal)
const styles = StyleSheet.create({
  centeredView:{flex:1,justifyContent:'center',alignItems:'center',backgroundColor:'rgba(0,0,0,0.7)'},
  modalView:{margin:20,backgroundColor:'#252525',borderRadius:20,padding:35,alignItems:'center',shadowColor:'#000',shadowOffset:{width:0,height:2},shadowOpacity:0.25,shadowRadius:4,elevation:5,width:'90%',maxWidth:400},
  modalTitle:{marginBottom:25,textAlign:'center',fontSize:24,fontWeight:'bold',color:'#FFFFFF'},
  input:{width:'100%',backgroundColor:'#333',borderRadius:8,padding:15,marginBottom:15,color:'#FFFFFF',fontSize:16},
  button:{borderRadius:8,padding:15,elevation:2,width:'100%',backgroundColor:'#F39C12',marginBottom:10},
  buttonClose:{backgroundColor:'#555'},
  buttonText:{color:'#1a1a1a',fontWeight:'bold',textAlign:'center',fontSize:16}
});

export default RegisterModal;