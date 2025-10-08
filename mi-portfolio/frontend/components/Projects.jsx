import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, Pressable, Linking, Platform } from 'react-native';
import { getProjects, deleteProject } from '../services/api.js';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useAuth } from '../context/AuthContext.jsx';
import EditProjectModal from './EditProjectModal.jsx';
import AddProjectModal from './AddProjectModal.jsx';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const { user } = useAuth();
  
  const [isEditModalVisible, setEditModalVisible] = useState(false);
  const [isAddModalVisible, setAddModalVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const fetchProjects = () => {
    getProjects().then(response => setProjects(response.data)).catch(console.error);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async (id) => {
    if (Platform.OS === 'web' && confirm('¿Estás seguro de que quieres borrar este proyecto?')) {
      try {
        await deleteProject(id);
        fetchProjects();
      } catch (error) {
        alert('Error al borrar el proyecto.');
      }
    }
  };
  
  const handleEdit = (project) => {
    setSelectedProject(project);
    setEditModalVisible(true);
  };

  const handlePress = (url) => { if (Platform.OS === 'web') { window.open(url, '_blank'); } else { Linking.openURL(url); } };

  return (
    <View style={styles.section}>
      <View style={styles.titleContainer}>
        <Text style={styles.sectionTitle}>Proyectos</Text>
        {user && user.role === 'admin' && (
          <Pressable style={styles.addNewButton} onPress={() => setAddModalVisible(true)}>
            <Text style={styles.addNewButtonText}>+</Text>
          </Pressable>
        )}
      </View>
      
      {projects.map((project, index) => (
        <Animated.View key={project.id} style={styles.projectCard} entering={FadeInUp.delay(index * 150).duration(500)}>
          {user && user.role === 'admin' && (
            <View style={styles.adminActions}>
              <Pressable style={styles.adminButton} onPress={() => handleEdit(project)}><Text style={styles.adminButtonText}>Editar</Text></Pressable>
              <Pressable style={[styles.adminButton, styles.deleteButton]} onPress={() => handleDelete(project.id)}><Text style={styles.adminButtonText}>Borrar</Text></Pressable>
            </View>
          )}
          <Image source={{ uri: project.imageUrl }} style={styles.projectImage} />
          <Text style={styles.projectTitle}>{project.title}</Text>
          <Text style={styles.projectDescription}>{project.description}</Text>
          <Pressable style={({ pressed }) => [ styles.button, { opacity: pressed ? 0.7 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }]} onPress={() => handlePress(project.projectUrl)} disabled={!project.projectUrl}>
            <Text style={styles.buttonText}>Ver Proyecto</Text>
          </Pressable>
        </Animated.View>
      ))}

      <EditProjectModal visible={isEditModalVisible} onClose={() => setEditModalVisible(false)} project={selectedProject} onSave={fetchProjects} />
      <AddProjectModal visible={isAddModalVisible} onClose={() => setAddModalVisible(false)} onSave={fetchProjects} />
    </View>
  );
};

// Estilos (sin cambios)
const styles = StyleSheet.create({
  section: { paddingVertical: 60, paddingHorizontal: 20, backgroundColor: '#0F0F0F' },
  titleContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 40, position: 'relative', width: '100%' },
  sectionTitle: { fontSize: 32, fontWeight: 'bold', color: '#FFFFFF' },
  addNewButton: { position: 'absolute', right: 0, backgroundColor: '#28a745', justifyContent: 'center', alignItems: 'center', width: 35, height: 35, borderRadius: 17.5 },
  addNewButtonText: { color: 'white', fontSize: 24, fontWeight: 'bold', lineHeight: 35 },
  projectCard: { backgroundColor: '#252525', borderRadius: 12, padding: 20, marginBottom: 30, width: '100%' },
  adminActions: { position: 'absolute', top: 10, right: 10, flexDirection: 'row', zIndex: 1, gap: 10 },
  adminButton: { backgroundColor: '#007bff', paddingVertical: 5, paddingHorizontal: 10, borderRadius: 5 },
  deleteButton: { backgroundColor: '#dc3545' },
  adminButtonText: { color: 'white', fontWeight: 'bold' },
  projectImage: { width: '100%', height: 200, borderRadius: 8, marginBottom: 20, },
  projectTitle: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 10, },
  projectDescription: { fontSize: 16, color: '#ccc', marginBottom: 20, lineHeight: 24, },
  button: { backgroundColor: '#F39C12', paddingVertical: 12, paddingHorizontal: 25, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#1a1a1a', fontSize: 16, fontWeight: 'bold', }
});

export default Projects;