import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getSkills } from '../services/api.js';
import Animated, { FadeInUp } from 'react-native-reanimated'; // Importamos para la animación

const Skills = () => {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    getSkills().then(response => setSkills(response.data)).catch(console.error);
  }, []);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Habilidades Técnicas</Text>
      <View style={styles.skillsContainer}>
        {skills.map((skill, index) => (
          <Animated.View 
            key={skill.id} 
            style={styles.skillItem}
            entering={FadeInUp.delay(index * 150).duration(500)}
          >
            <Text style={styles.skillName}>{skill.name}</Text>
            <View style={styles.skillBar}>
              <View style={[styles.skillLevel, { width: `${skill.level}%` }]} />
            </View>
          </Animated.View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: { 
    paddingVertical: 60, 
    paddingHorizontal: 20, 
    backgroundColor: '#1a1a1a',
  },
  sectionTitle: { 
    fontSize: 32, 
    fontWeight: 'bold', 
    color: '#FFFFFF', 
    textAlign: 'center', 
    marginBottom: 40 
  },
  skillsContainer: { 
    width: '100%',
  },
  skillItem: { 
    marginBottom: 25,
  },
  skillName: { 
    color: '#EAEAEA', 
    fontSize: 18, 
    marginBottom: 10,
  },
  skillBar: { 
    height: 12, 
    backgroundColor: '#333', 
    borderRadius: 6, 
    width: '100%',
  },
  skillLevel: { 
    height: '100%', 
    backgroundColor: '#F39C12', // Naranja
    borderRadius: 6,
  },
});

export default Skills;