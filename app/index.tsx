import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { ArrowRight, BarChart3, Code, ShieldCheck, Waves } from 'lucide-react-native';
import { MotiText, MotiView } from 'moti';
import React from 'react';
import { Dimensions, ImageBackground, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function LandingPage() {
    const router = useRouter();

    const StackPill = ({ icon: Icon, label, delay }: any) => (
        <MotiView
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'timing', duration: 1000, delay }}
            style={styles.stackPill}
        >
            <Icon color="#00D1FF" size={14} />
            <Text style={styles.stackPillText}>{label}</Text>
        </MotiView>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            
            {/* BACKGROUND FULLSCREEN */}
            <MotiView
                from={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 30000, type: 'timing', loop: true, repeatReverse: true }}
                style={StyleSheet.absoluteFill}
            >
                <ImageBackground 
                    source={{ uri: 'https://images.unsplash.com/photo-1540202403-b7abd6747a18?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }} 
                    style={styles.fullBackground}
                    imageStyle={{ resizeMode: 'cover' }}
                />
            </MotiView>

            {/* GRADIENTE DE COBERTURA TOTAL */}
            <LinearGradient 
                colors={['rgba(0,8,20,0.1)', 'rgba(0,8,20,0.4)', '#000814']} 
                style={StyleSheet.absoluteFill}
            />

            <ScrollView 
                showsVerticalScrollIndicator={false} 
                contentContainerStyle={styles.scrollContent}
            >
                {/* CONTEÚDO PRINCIPAL (HERO) */}
                <View style={styles.heroSection}>
                    <MotiView
                        from={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        style={styles.iconBadge}
                    >
                        <Waves color="#00D1FF" size={32} />
                    </MotiView>

                    <MotiText 
                        from={{ opacity: 0, translateX: -20 }}
                        animate={{ opacity: 1, translateX: 0 }}
                        style={styles.title}
                    >
                        Janderson<Text style={{ color: '#00D1FF' }}>.Dev</Text>
                    </MotiText>
                    
                    <View style={styles.stackRow}>
                        <StackPill icon={Code} label="Frontend" delay={500} />
                        <StackPill icon={BarChart3} label="Data BI" delay={700} />
                        <StackPill icon={ShieldCheck} label="Cyber" delay={900} />
                    </View>

                    <MotiView
                        from={{ opacity: 0, translateY: 40 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ delay: 1200 }}
                        style={styles.actionContainer}
                    >
                        <TouchableOpacity 
                            activeOpacity={0.9}
                            style={styles.mainButton} 
                            onPress={() => router.replace('/(tabs)')}
                        >
                            <Text style={styles.buttonText}>Acessar Ecossistema</Text>
                            <View style={styles.arrowIcon}>
                                <ArrowRight color="#000814" size={20} />
                            </View>
                        </TouchableOpacity>

                        <View style={styles.authActionsRow}>
                            <TouchableOpacity 
                                style={styles.clientLoginButton}
                                onPress={() => router.push('/login')}
                            >
                                <Text style={styles.clientLoginText}>Login</Text>
                            </TouchableOpacity>

                            <View style={styles.authDivider} />

                            <TouchableOpacity 
                                style={styles.registerLink}
                                onPress={() => router.push('/Register')}
                            >
                                <Text style={styles.registerText}>Novo Registro</Text>
                            </TouchableOpacity>
                        </View>
                    </MotiView>
                </View>

                {/* ELEMENTO VISUAL DO FOOTER (NO LUGAR DOS CARDS) */}
                <View style={styles.visualFooter}>
                    <MotiView
                        from={{ opacity: 0.2, translateY: 0 }}
                        animate={{ opacity: 0.8, translateY: 10 }}
                        transition={{ loop: true, type: 'timing', duration: 1500, repeatReverse: true }}
                        style={styles.scrollIndicator}
                    >
                    </MotiView>

                    <View style={styles.quoteBox}>
                        <View style={styles.line} />
                        <Text style={styles.quoteText}>
                            Transformando dados em <Text style={{color: '#00D1FF'}}>experiências</Text> digitais seguras.
                        </Text>
                        <View style={styles.line} />
                    </View>
                </View>

                <Text style={styles.versionText}>BUILD 2026 • TODOS OS DIREITOS RESERVADOS</Text>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#000814' },
    fullBackground: { width: width, height: height },
    scrollContent: { 
        minHeight: height,
        paddingBottom: 60 
    },
    heroSection: {
        paddingHorizontal: 20,
        paddingTop: height * 0.15, // Ajuste para centralizar o texto no meio da tela
    },
    iconBadge: {
        width: 60, height: 60,
        backgroundColor: 'rgba(0, 209, 255, 0.08)',
        borderRadius: 20,
        justifyContent: 'center', alignItems: 'center',
        marginBottom: 20,
        borderWidth: 1, borderColor: 'rgba(0, 209, 255, 0.3)',
    },
    title: { color: '#fff', fontSize: 52, fontWeight: '900', letterSpacing: -2, lineHeight: 50 },
    
    stackRow: { flexDirection: 'row', gap: 8, marginTop: 25 },
    stackPill: {
        flexDirection: 'row', alignItems: 'center', gap: 6,
        backgroundColor: 'rgba(255,255,255,0.05)',
        paddingVertical: 8, paddingHorizontal: 12,
        borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)'
    },
    stackPillText: { color: 'rgba(255,255,255,0.7)', fontSize: 10, fontWeight: '800', textTransform: 'uppercase' },

    actionContainer: { marginTop: 40 },
    mainButton: { 
        backgroundColor: '#fff', height: 72, borderRadius: 24,
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        paddingHorizontal: 20, shadowColor: '#00D1FF', shadowOpacity: 0.3, shadowRadius: 20
    },
    buttonText: { color: '#000814', fontWeight: '900', fontSize: 18 },
    arrowIcon: {
        width: 45, height: 45, borderRadius: 15,
        backgroundColor: '#00D1FF', justifyContent: 'center', alignItems: 'center'
    },

    authActionsRow: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        marginTop: 30, gap: 20,
    },
    clientLoginButton: {
        paddingVertical: 10, paddingHorizontal: 20,
        borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.03)'
    },
    clientLoginText: { color: '#fff', fontSize: 14, fontWeight: '700' },
    authDivider: { width: 1, height: 15, backgroundColor: 'rgba(255, 255, 255, 0.2)' },
    registerLink: { paddingVertical: 5 },
    registerText: { color: '#00D1FF', fontSize: 14, fontWeight: '800' },

    // NOVOS ELEMENTOS VISUAIS DO FOOTER
    visualFooter: {
        marginTop: 80,
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    scrollIndicator: {
        alignItems: 'center',
        marginBottom: 60,
        gap: 8
    },
    scrollText: {
        color: 'rgba(0, 209, 255, 0.4)',
        fontSize: 12,
        fontWeight: '600',
        letterSpacing: 1
    },
    quoteBox: {
        width: '100%',
        alignItems: 'center',
        gap: 20
    },
    line: {
        width: 40,
        height: 2,
        backgroundColor: 'rgba(0, 209, 255, 0.2)',
    },
    quoteText: {
        color: 'rgba(255,255,255,0.4)',
        textAlign: 'center',
        fontSize: 16,
        fontStyle: 'italic',
        lineHeight: 24,
    },
    versionText: { 
        color: 'rgba(255,255,255,0.1)', 
        textAlign: 'center', 
        marginTop: 100, 
        fontSize: 9, 
        letterSpacing: 4 
    }
});