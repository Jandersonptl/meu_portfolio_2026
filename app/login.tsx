import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { ArrowRight, ChevronLeft, Lock, Mail } from 'lucide-react-native';
import { MotiView } from 'moti';
import React from 'react';
import { KeyboardAvoidingView, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Login() {
    const router = useRouter();

    return (
        <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
            style={styles.container}
        >
            <StatusBar barStyle="light-content" />
            <LinearGradient colors={['#000814', '#001d3d']} style={StyleSheet.absoluteFill} />

            <MotiView 
                from={{ opacity: 0, translateY: -20 }}
                animate={{ opacity: 1, translateY: 0 }}
                style={styles.header}
            >
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <ChevronLeft color="#00D1FF" size={28} />
                </TouchableOpacity>
                <Text style={styles.title}>Acesso <Text style={{ color: '#00D1FF' }}>Admin</Text></Text>
                <Text style={styles.subtitle}>Conecte-se ao terminal de controle.</Text>
            </MotiView>

            <MotiView 
                from={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 200 }}
                style={styles.form}
            >
                <View style={styles.inputWrapper}>
                    <Mail color="rgba(0, 209, 255, 0.5)" size={20} />
                    <TextInput 
                        placeholder="E-mail de acesso" 
                        style={styles.input} 
                        placeholderTextColor="rgba(255,255,255,0.3)" 
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                </View>

                <View style={styles.inputWrapper}>
                    <Lock color="rgba(0, 209, 255, 0.5)" size={20} />
                    <TextInput 
                        placeholder="Chave de segurança" 
                        style={styles.input} 
                        placeholderTextColor="rgba(255,255,255,0.3)" 
                        secureTextEntry 
                    />
                </View>

                <TouchableOpacity 
                    style={styles.mainButton} 
                    onPress={() => router.replace('/(tabs)')}
                >
                    <LinearGradient 
                        colors={['#00D1FF', '#0077B6']} 
                        start={{ x: 0, y: 0 }} 
                        end={{ x: 1, y: 0 }} 
                        style={styles.gradientBtn}
                    >
                        <Text style={styles.buttonText}>AUTENTICAR</Text>
                        <ArrowRight color="#fff" size={20} />
                    </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.push('/Register')} style={styles.footerLink}>
                    <Text style={styles.footerText}>Não possui credenciais? </Text>
                    <Text style={[styles.footerText, { color: '#00D1FF', fontWeight: 'bold' }]}>Registrar</Text>
                </TouchableOpacity>
            </MotiView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#000814', justifyContent: 'center', padding: 30 },
    header: { marginBottom: 40 },
    backBtn: { marginBottom: 20, marginLeft: -10 },
    title: { fontSize: 36, fontWeight: '900', color: '#fff', letterSpacing: -1 },
    subtitle: { fontSize: 16, color: 'rgba(255,255,255,0.5)', marginTop: 5 },
    form: { gap: 15 },
    inputWrapper: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        backgroundColor: 'rgba(255,255,255,0.05)', 
        borderRadius: 18, 
        paddingHorizontal: 15, 
        height: 65,
        borderWidth: 1,
        borderColor: 'rgba(0, 209, 255, 0.1)'
    },
    input: { flex: 1, marginLeft: 12, color: '#fff', fontSize: 16 },
    mainButton: { marginTop: 10, height: 65, borderRadius: 18, overflow: 'hidden' },
    gradientBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
    buttonText: { color: '#fff', fontWeight: '900', letterSpacing: 1 },
    footerLink: { flexDirection: 'row', justifyContent: 'center', marginTop: 25 },
    footerText: { color: 'rgba(255,255,255,0.4)', fontSize: 14 }
});