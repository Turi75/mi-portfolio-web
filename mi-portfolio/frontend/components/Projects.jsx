import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, Pressable, Linking, Platform } from 'react-native';
import { getProjects } from '../services/api.js';
import Animated, { FadeInUp } from 'react-native-reanimated';

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    getProjects().then(response => setProjects(response.data)).catch(console.error);
  }, []);
  
  const handlePress = (url) => {
    if (Platform.OS === 'web') {
      window.open(url, '_blank');
    } else {
      Linking.openURL(url);
    }
  };

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Proyectos</Text>
      {projects.map((project, index) => (
        <Animated.View 
          key={project.id} 
          style={styles.projectCard}
          entering={FadeInUp.delay(index * 150).duration(500)}
        >
          <Image source={{ uri: project.imageUrl }} style={styles.projectImage} />
          <Text style={styles.projectTitle}>{project.title}</Text>
          <Text style={styles.projectDescription}>{project.description}</Text>
          <Pressable 
            style={({ pressed }) => [
              styles.button,
              { opacity: pressed ? 0.7 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] } // Efecto al presionar
            ]}
            onPress={() => handlePress(project.projectUrl)}
            disabled={!project.projectUrl}
          >
            <Text style={styles.buttonText}>Ver Proyecto</Text>
          </Pressable>
        </Animated.View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  section: { 
    paddingVertical: 60, 
    paddingHorizontal: 20,
    backgroundColor: '#0F0F0F',
  },
  sectionTitle: { 
    fontSize: 32, 
    fontWeight: 'bold', 
    color: '#FFFFFF', 
    textAlign: 'center', 
    marginBottom: 40 
  },
  projectCard: { 
    backgroundColor: '#252525', 
    borderRadius: 12, 
    padding: 20, 
    marginBottom: 30, 
    width: '100%',
  },
  projectImage: { 
    width: '100%', 
    height: 200, 
    borderRadius: 8, 
    marginBottom: 20,
  },
  projectTitle: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#FFFFFF', 
    marginBottom: 10,
  },
  projectDescription: { 
    fontSize: 16, 
    color: '#ccc', 
    marginBottom: 20,
    lineHeight: 24,
  },
  button: {
    backgroundColor: '#F39C12',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    alignItems: 'center',
    transitionDuration: '0.3s', // Transición suave para web
  },
  buttonText: {
    color: '#1a1a1a',
    fontSize: 16,
    fontWeight: 'bold',
  }
});

export default Projects;