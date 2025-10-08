import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Hero = () => (
  <View style={styles.heroContainer}>
    <Text style={styles.heroTitle}>Juan Pérez</Text>
    <Text style={styles.heroSubtitle}>Desarrollador Full Stack</Text>
  </View>
);

const styles = StyleSheet.create({
  heroContainer: {
    height: 400,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F0F0F', // Fondo negro suave
    paddingHorizontal: 20,
  },
  heroTitle: {
    fontSize: 52,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 24,
    color: '#F39C12', // Naranja suave
    marginTop: 10,
  },
});

export default Hero;