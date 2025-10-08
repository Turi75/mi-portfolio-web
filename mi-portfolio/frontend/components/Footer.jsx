import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Footer = () => (
  <View style={styles.footerContainer}>
    <Text style={styles.footerText}>© 2025 Juan Pérez. Todos los derechos reservados.</Text>
    <Text style={styles.footerText}>Desarrollado con React Native & Node.js</Text>
  </View>
);

const styles = StyleSheet.create({
  footerContainer: {
    backgroundColor: '#1a1a1a',
    paddingVertical: 30,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  footerText: {
    color: '#888',
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: 2,
  },
});

export default Footer;