import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Modal, Alert } from 'react-native';
import { updateSkill } from '../services/api';

const EditSkillModal = ({ visible, onClose, skill, onSave }) => {
  const [name, setName] = useState('');
  const [level, setLevel] = useState('');

  useEffect(() => {
    if (skill) {
      setName(skill.name);
      setLevel(skill.level.toString());
    }
  }, [skill]);

  const handleUpdate = async () => {
    const levelNumber = parseInt(level, 10);
    if (!name || isNaN(levelNumber) || levelNumber < 0 || levelNumber > 100) {
      Alert.alert('Error', 'El nombre es obligatorio y el nivel debe ser un número entre 0 y 100.');
      return;
    }
    try {
      await updateSkill(skill.id, { name, level: levelNumber });
      onSave();
      onClose();
    } catch (error) {
      Alert.alert('Error', 'No se pudo actualizar la habilidad.');
    }
  };

  return (
    <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalTitle}>Editar Habilidad</Text>
          <TextInput style={styles.input} placeholder="Nombre de la habilidad" placeholderTextColor="#888" value={name} onChangeText={setName} />
          <TextInput style={styles.input} placeholder="Nivel (0-100)" placeholderTextColor="#888" value={level} onChangeText={setLevel} keyboardType="numeric" />
          <Pressable style={styles.button} onPress={handleUpdate}><Text style={styles.buttonText}>Guardar Cambios</Text></Pressable>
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
    button:{borderRadius:8,padding:15,width:'100%',backgroundColor:'#F39C12',marginBottom:10},
    buttonClose:{backgroundColor:'#555'},
    buttonText:{color:'#1a1a1a',fontWeight:'bold',textAlign:'center',fontSize:16}
});

export default EditSkillModal;