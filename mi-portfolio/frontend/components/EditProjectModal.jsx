import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Modal, Alert } from 'react-native';
import { updateProject } from '../services/api';

const EditProjectModal = ({ visible, onClose, project, onSave }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [projectUrl, setProjectUrl] = useState('');

  // Este hook se activa para rellenar el formulario con los datos del proyecto seleccionado
  useEffect(() => {
    if (project) {
      setTitle(project.title);
      setDescription(project.description);
      setImageUrl(project.imageUrl || '');
      setProjectUrl(project.projectUrl || '');
    }
  }, [project]);

  const handleUpdate = async () => {
    if (!title || !description) {
      Alert.alert('Error', 'El título y la descripción son obligatorios.');
      return;
    }
    
    try {
      const updatedData = { title, description, imageUrl, projectUrl };
      await updateProject(project.id, updatedData);
      onSave();  // Llama a la función para refrescar la lista de proyectos
      onClose(); // Cierra el modal
    } catch (error) {
      Alert.alert('Error', 'No se pudo actualizar el proyecto.');
    }
  };

  return (
    <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalTitle}>Editar Proyecto</Text>
          <TextInput style={styles.input} placeholder="Título del Proyecto" placeholderTextColor="#888" value={title} onChangeText={setTitle} />
          <TextInput style={styles.input} placeholder="Descripción" placeholderTextColor="#888" value={description} onChangeText={setDescription} multiline />
          <TextInput style={styles.input} placeholder="URL de la Imagen" placeholderTextColor="#888" value={imageUrl} onChangeText={setImageUrl} />
          <TextInput style={styles.input} placeholder="URL del Proyecto" placeholderTextColor="#888" value={projectUrl} onChangeText={setProjectUrl} />
          <Pressable style={styles.button} onPress={handleUpdate}><Text style={styles.buttonText}>Guardar Cambios</Text></Pressable>
          <Pressable style={[styles.button, styles.buttonClose]} onPress={onClose}><Text style={styles.buttonText}>Cancelar</Text></Pressable>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView:{flex:1,justifyContent:'center',alignItems:'center',backgroundColor:'rgba(0,0,0,0.7)'},
  modalView:{margin:20,backgroundColor:'#252525',borderRadius:20,padding:35,alignItems:'center',shadowColor:'#000',shadowOffset:{width:0,height:2},shadowOpacity:0.25,shadowRadius:4,elevation:5,width:'90%',maxWidth:500},
  modalTitle:{marginBottom:25,textAlign:'center',fontSize:24,fontWeight:'bold',color:'#FFFFFF'},
  input:{width:'100%',backgroundColor:'#333',borderRadius:8,padding:15,marginBottom:15,color:'#FFFFFF',fontSize:16},
  button:{borderRadius:8,padding:15,elevation:2,width:'100%',backgroundColor:'#F39C12',marginBottom:10},
  buttonClose:{backgroundColor:'#555'},
  buttonText:{color:'#1a1a1a',fontWeight:'bold',textAlign:'center',fontSize:16}
});

export default EditProjectModal;