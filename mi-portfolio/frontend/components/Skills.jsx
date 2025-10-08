import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Platform } from 'react-native';
import { getSkills, deleteSkill } from '../services/api.js';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useAuth } from '../context/AuthContext.jsx';
import EditSkillModal from './EditSkillModal.jsx';
import AddSkillModal from './AddSkillModal.jsx';

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const { user } = useAuth();
  
  const [isEditModalVisible, setEditModalVisible] = useState(false);
  const [isAddModalVisible, setAddModalVisible] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(null);

  const fetchSkills = () => {
    getSkills().then(response => setSkills(response.data)).catch(console.error);
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleDelete = async (id) => {
    if (Platform.OS === 'web' && confirm('¿Estás seguro de que quieres borrar esta habilidad?')) {
      try {
        await deleteSkill(id);
        fetchSkills();
      } catch (error) {
        alert('Error al borrar la habilidad.');
      }
    }
  };

  const handleEdit = (skill) => {
    setSelectedSkill(skill);
    setEditModalVisible(true);
  };

  return (
    <View style={styles.section}>
      <View style={styles.titleContainer}>
        <Text style={styles.sectionTitle}>Habilidades Técnicas</Text>
        {user && user.role === 'admin' && (
          <Pressable style={styles.addNewButton} onPress={() => setAddModalVisible(true)}>
            <Text style={styles.addNewButtonText}>+</Text>
          </Pressable>
        )}
      </View>
      
      <View style={styles.skillsContainer}>
        {skills.map((skill, index) => (
          <Animated.View key={skill.id} style={styles.skillItem} entering={FadeInUp.delay(index * 150).duration(500)}>
            <View style={styles.skillHeader}>
              <Text style={styles.skillName}>{skill.name}</Text>
              {user && user.role === 'admin' && (
                <View style={styles.adminActions}>
                  <Pressable style={styles.adminButton} onPress={() => handleEdit(skill)}><Text style={styles.adminButtonText}>Editar</Text></Pressable>
                  <Pressable style={[styles.adminButton, styles.deleteButton]} onPress={() => handleDelete(skill.id)}><Text style={styles.adminButtonText}>Borrar</Text></Pressable>
                </View>
              )}
            </View>
            <View style={styles.skillBar}>
              <View style={[styles.skillLevel, { width: `${skill.level}%` }]} />
            </View>
          </Animated.View>
        ))}
      </View>

      <EditSkillModal visible={isEditModalVisible} onClose={() => setEditModalVisible(false)} skill={selectedSkill} onSave={fetchSkills} />
      <AddSkillModal visible={isAddModalVisible} onClose={() => setAddModalVisible(false)} onSave={fetchSkills} />
    </View>
  );
};

const styles = StyleSheet.create({
  section: { paddingVertical: 60, paddingHorizontal: 20, backgroundColor: '#1a1a1a' },
  titleContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 40, position: 'relative', width: '100%' },
  sectionTitle: { fontSize: 32, fontWeight: 'bold', color: '#FFFFFF' },
  addNewButton: { position: 'absolute', right: 0, backgroundColor: '#28a745', justifyContent: 'center', alignItems: 'center', width: 35, height: 35, borderRadius: 17.5 },
  addNewButtonText: { color: 'white', fontSize: 24, fontWeight: 'bold', lineHeight: 35 },
  skillsContainer: { width: '100%' },
  skillItem: { marginBottom: 25 },
  skillHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  skillName: { color: '#EAEAEA', fontSize: 18 },
  adminActions: { flexDirection: 'row', gap: 10 },
  adminButton: { backgroundColor: '#007bff', paddingVertical: 5, paddingHorizontal: 10, borderRadius: 5 },
  deleteButton: { backgroundColor: '#dc3545' },
  adminButtonText: { color: 'white', fontSize: 12, fontWeight: 'bold' },
  skillBar: { height: 12, backgroundColor: '#333', borderRadius: 6, width: '100%' },
  skillLevel: { height: '100%', backgroundColor: '#F39C12', borderRadius: 6 },
});

export default Skills;