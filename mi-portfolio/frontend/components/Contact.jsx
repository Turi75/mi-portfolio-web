import React from 'react';
import { View, Text, StyleSheet, Pressable, Linking } from 'react-native';

const Contact = () => {
  const email = 'juan.perez.dev@email.com';

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Contacto</Text>
      <Text style={styles.contactText}>
        ¿Interesado en colaborar? ¡Envíame un mensaje!
      </Text>
      <Pressable 
        style={({ pressed }) => [
          styles.button,
          { opacity: pressed ? 0.7 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }
        ]}
        onPress={() => Linking.openURL(`mailto:${email}`)}
      >
        <Text style={styles.buttonText}>{email}</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  section: { 
    paddingVertical: 60, 
    paddingHorizontal: 20,
    backgroundColor: '#0F0F0F',
    alignItems: 'center',
  },
  sectionTitle: { 
    fontSize: 32, 
    fontWeight: 'bold', 
    color: '#FFFFFF', 
    textAlign: 'center', 
    marginBottom: 20 
  },
  contactText: {
    fontSize: 18,
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#F39C12',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#1a1a1a',
    fontSize: 16,
    fontWeight: 'bold',
  }
});

export default Contact;