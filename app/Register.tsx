import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { CheckCircle2, ChevronLeft, Key, Lock, Mail, User } from 'lucide-react-native';
import { MotiView } from 'moti';
import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Register() {
    const router = useRouter();

    return (
        <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
            style={styles.container}
        >
            <LinearGradient colors={['#000814', '#001d3d']} style={StyleSheet.absoluteFill} />
            
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 30 }}>
                <MotiView from={{ opacity: 0, translateX: -20 }} animate={{ opacity: 1, translateX: 0 }}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft color="#00D1FF" size={28} />
                    </TouchableOpacity>
                    <Text style={styles.title}>Novo <Text style={{ color: '#00D1FF' }}>Membro</Text></Text>
                    <Text style={styles.subtitle}>Crie sua conta para acessar o dashboard.</Text>
                </MotiView>

                <View style={styles.form}>
                    <View style={styles.inputWrapper}>
                        <User color="rgba(0, 209, 255, 0.5)" size={20} />
                        <TextInput placeholder="Nome completo" style={styles.input} placeholderTextColor="rgba(255,255,255,0.3)" />
                    </View>

                    <View style={styles.inputWrapper}>
                        <Mail color="rgba(0, 209, 255, 0.5)" size={20} />
                        <TextInput placeholder="E-mail" style={styles.input} placeholderTextColor="rgba(255,255,255,0.3)" keyboardType="email-address" />
                    </View>

                    <View style={styles.inputWrapper}>
                        <Lock color="rgba(0, 209, 255, 0.5)" size={20} />
                        <TextInput placeholder="Senha" style={styles.input} placeholderTextColor="rgba(255,255,255,0.3)" secureTextEntry />
                    </View>

                    <View style={[styles.inputWrapper, { borderColor: 'rgba(0, 209, 255, 0.4)' }]}>
                        <Key color="#00D1FF" size={20} />
                        <TextInput placeholder="Código de Convite" style={styles.input} placeholderTextColor="rgba(255,255,255,0.3)" />
                    </View>

                    <TouchableOpacity style={styles.mainButton} onPress={() => router.replace('../Login')}>
                        <LinearGradient colors={['#00D1FF', '#0077B6']} style={styles.gradientBtn}>
                            <Text style={styles.buttonText}>FINALIZAR REGISTRO</Text>
                            <CheckCircle2 color="#fff" size={20} />
                        </LinearGradient>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity onPress={() => router.back()} style={styles.footerLink}>
                    <Text style={styles.footerText}>Já possui acesso? </Text>
                    <Text style={[styles.footerText, { color: '#00D1FF', fontWeight: 'bold' }]}>Fazer Login</Text>
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

// Os estilos são idênticos aos do Login para manter consistência, 
// você pode até extraí-los para um arquivo global depois.
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#000814' },
    backBtn: { marginBottom: 20, marginLeft: -10 },
    title: { fontSize: 36, fontWeight: '900', color: '#fff', letterSpacing: -1 },
    subtitle: { fontSize: 16, color: 'rgba(255,255,255,0.5)', marginTop: 5, marginBottom: 30 },
    form: { gap: 15 },
    inputWrapper: { 
        flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.05)', 
        borderRadius: 18, paddingHorizontal: 15, height: 65, borderWidth: 1, borderColor: 'rgba(0, 209, 255, 0.1)'
    },
    input: { flex: 1, marginLeft: 12, color: '#fff', fontSize: 16 },
    mainButton: { marginTop: 10, height: 65, borderRadius: 18, overflow: 'hidden' },
    gradientBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
    buttonText: { color: '#fff', fontWeight: '900', letterSpacing: 1 },
    footerLink: { flexDirection: 'row', justifyContent: 'center', marginTop: 25 },
    footerText: { color: 'rgba(255,255,255,0.4)', fontSize: 14 }
});