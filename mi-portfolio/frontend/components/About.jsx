import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const About = () => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Sobre Mí</Text>
    <Text style={styles.aboutText}>
      Soy un apasionado desarrollador Full Stack con experiencia en la creación de aplicaciones web y móviles modernas y eficientes. Mi objetivo es transformar ideas en soluciones tecnológicas robustas, intuitivas y visualmente atractivas, utilizando siempre las mejores prácticas del desarrollo de software.
    </Text>
  </View>
);

const styles = StyleSheet.create({
  section: { 
    paddingVertical: 60, 
    paddingHorizontal: 20, 
    backgroundColor: '#1a1a1a',
    alignItems: 'center',
  },
  sectionTitle: { 
    fontSize: 32, 
    fontWeight: 'bold', 
    color: '#FFFFFF', 
    textAlign: 'center', 
    marginBottom: 30 
  },
  aboutText: {
    fontSize: 18,
    color: '#ccc',
    textAlign: 'center',
    lineHeight: 28,
    maxWidth: 700, // Para que el texto no sea demasiado ancho
  }
});

export default About;