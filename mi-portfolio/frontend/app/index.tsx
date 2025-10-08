import React, { useState } from 'react';
import { StyleSheet, ScrollView, SafeAreaView, StatusBar, View, Text, Pressable } from 'react-native';

import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Skills from '../components/Skills.jsx';
import Projects from '../components/Projects.jsx';
import Contact from '../components/Contact.jsx';
import Footer from '../components/Footer.jsx';
import LoginModal from '../components/LoginModal.jsx';
import RegisterModal from '../components/RegisterModal.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function HomeScreen() {
  const [loginModalVisible, setLoginModalVisible] = useState(false);
  const [registerModalVisible, setRegisterModalVisible] = useState(false);
  const { user, logout } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.authBar}>
        {user ? (
          <>
            <Text style={styles.welcomeText}>Hola, {user.role === 'admin' ? 'Admin' : 'Visitante'}</Text>
            <Pressable style={styles.authButton} onPress={logout}>
              <Text style={styles.authButtonText}>Cerrar Sesión</Text>
            </Pressable>
          </>
        ) : (
          <View style={styles.loggedOutButtons}>
            <Pressable style={styles.authButton} onPress={() => setRegisterModalVisible(true)}>
              <Text style={styles.authButtonText}>Registrarse</Text>
            </Pressable>
            <Pressable style={styles.authButton} onPress={() => setLoginModalVisible(true)}>
              <Text style={styles.authButtonText}>Iniciar Sesión</Text>
            </Pressable>
          </View>
        )}
      </View>
      
      <LoginModal visible={loginModalVisible} onClose={() => setLoginModalVisible(false)} />
      <RegisterModal visible={registerModalVisible} onClose={() => setRegisterModalVisible(false)} />

      <ScrollView>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F0F' },
  authBar: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 10, backgroundColor: '#1a1a1a', minHeight: 60 },
  welcomeText: { color: '#ccc', marginRight: 15, fontSize: 16 },
  authButton: { backgroundColor: '#F39C12', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 6 },
  authButtonText: { color: '#1a1a1a', fontWeight: 'bold' },
  loggedOutButtons: { flexDirection: 'row', gap: 10 },
});