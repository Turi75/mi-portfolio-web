import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Modal, Alert } from 'react-native';
import { createSkill } from '../services/api';

const AddSkillModal = ({ visible, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [level, setLevel] = useState('');

  const handleSave = async () => {
    const levelNumber = parseInt(level, 10);
    if (!name || isNaN(levelNumber) || levelNumber < 0 || levelNumber > 100) {
      Alert.alert('Error', 'El nombre es obligatorio y el nivel debe ser un número entre 0 y 100.');
      return;
    }
    try {
      await createSkill({ name, level: levelNumber });
      onSave();
      onClose();
    } catch (error) {
      Alert.alert('Error', 'No se pudo crear la habilidad.');
    }
  };

  return (
    <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalTitle}>Añadir Habilidad</Text>
          <TextInput style={styles.input} placeholder="Nombre de la habilidad" placeholderTextColor="#888" value={name} onChangeText={setName} />
          <TextInput style={styles.input} placeholder="Nivel (0-100)" placeholderTextColor="#888" value={level} onChangeText={setLevel} keyboardType="numeric" />
          <Pressable style={styles.button} onPress={handleSave}><Text style={styles.buttonText}>Crear Habilidad</Text></Pressable>
          <Pressable style={[styles.button, styles.buttonClose]} onPress={onClose}><Text style={styles.buttonText}>Cancelar</Text></Pressable>
        </View>
      </View>
    </Modal>
  );
};

// Estilos
const styles = StyleSheet.create({
  centeredView:{flex:1,justifyContent:'center',alignItems:'center',backgroundColor:'rgba(0,0,0,0.7)'},
  modalView:{margin:20,backgroundColor:'#252525',borderRadius:20,padding:35,alignItems:'center',width:'90%',maxWidth:400},
  modalTitle:{marginBottom:25,textAlign:'center',fontSize:24,fontWeight:'bold',color:'#FFFFFF'},
  input:{width:'100%',backgroundColor:'#333',borderRadius:8,padding:15,marginBottom:15,color:'#FFFFFF',fontSize:16},
  button:{borderRadius:8,padding:15,width:'100%',backgroundColor:'#28a745',marginBottom:10},
  buttonClose:{backgroundColor:'#555'},
  buttonText:{color:'#FFFFFF',fontWeight:'bold',textAlign:'center',fontSize:16}
});

export default AddSkillModal;