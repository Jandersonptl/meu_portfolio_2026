import { LinearGradient } from 'expo-linear-gradient';
import { Anchor, Database, GraduationCap, Microscope, ShieldCheck } from 'lucide-react-native';
import { MotiView } from 'moti';
import React from 'react';
import { Dimensions, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

const { height } = Dimensions.get('window');

export default function FormacaoScreen() {
    const { colors } = useTheme();

    const jornada = [
        {
            ano: '2019 - 2021',
            titulo: 'Análise e Desenv. de Sistemas',
            instituicao: 'UNINTER',
            desc: 'Onde tudo começou. O despertar para a engenharia de software e arquitetura de sistemas.',
            icon: <Anchor size={24} color="#FFF" />,
            depth: 'Nível do Mar'
        },
        {
            ano: '2022 - 2023',
            titulo: 'Pós em Ciência de Dados & IA',
            instituicao: 'UNINTER',
            desc: 'Mergulho em modelos preditivos, redes neurais e a matemática por trás da inteligência.',
            icon: <Database size={24} color="#FFF" />,
            depth: 'Zona Mesopelágica'
        },
        {
            ano: '2023 - 2024',
            titulo: 'Pós em Cibersegurança',
            instituicao: 'UNINTER',
            desc: 'Protegendo o ecossistema digital contra ameaças e vulnerabilidades críticas.',
            icon: <ShieldCheck size={24} color="#FFF" />,
            depth: 'Zona Batipelágica'
        },
        {
            ano: '2025 - Cursando',
            titulo: 'Mestrado em Gestão de T.I',
            instituicao: 'Mestrado Acadêmico',
            desc: 'A visão estratégica. Liderança e governança sobre as tecnologias que moldam o futuro.',
            icon: <Microscope size={24} color="#FFF" />,
            depth: 'Abismo do Conhecimento'
        }
    ];

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#007AFF', '#001D3D', '#000814']}
                style={StyleSheet.absoluteFill}
            />

            <ScrollView 
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <MotiView 
                    from={{ opacity: 0, translateY: -20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 1000 }}
                    style={styles.header}
                >
                    <GraduationCap size={40} color={colors.tint} />
                    <Text style={[styles.headerTitle, { color: '#FFF' }]}>Jornada Acadêmica</Text>
                    <Text style={styles.headerSubtitle}>Mergulhando fundo no conhecimento</Text>
                </MotiView>

                {jornada.map((item, index) => (
                    <View key={index} style={styles.timelineItem}>
                        <View style={styles.lineIndicator}>
                            <MotiView 
                                from={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: index * 300, type: 'spring' }}
                                style={[styles.dot, { backgroundColor: colors.tint }]} 
                            />
                            {index !== jornada.length - 1 && <View style={styles.verticalLine} />}
                        </View>

                        {/* ANIMAÇÃO CORRIGIDA AQUI: Removido whileInView */}
                        <MotiView 
                            from={{ opacity: 0, translateX: 50 }}
                            animate={{ opacity: 1, translateX: 0 }}
                            transition={{ 
                                delay: 400 + (index * 200), 
                                type: 'timing',
                                duration: 600 
                            }}
                            style={[styles.card, { backgroundColor: 'rgba(255,255,255,0.08)' }]}
                        >
                            <View style={styles.cardHeader}>
                                <View style={[styles.iconContainer, { backgroundColor: colors.tint }]}>
                                    {item.icon}
                                </View>
                                <View>
                                    <Text style={styles.anoText}>{item.ano}</Text>
                                    <Text style={styles.depthText}>{item.depth}</Text>
                                </View>
                            </View>

                            <Text style={styles.tituloText}>{item.titulo}</Text>
                            <Text style={[styles.instText, { color: colors.tint }]}>{item.instituicao}</Text>
                            <Text style={styles.descText}>{item.desc}</Text>
                        </MotiView>
                    </View>
                ))}

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Sempre em busca da próxima onda de inovação.</Text>
                </View>
            </ScrollView>
        </View>
    );
}

// ... styles permanecem os mesmos
const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { padding: 25, paddingTop: 60 },
    header: { alignItems: 'center', marginBottom: 50 },
    headerTitle: { fontSize: 28, fontWeight: '900', marginTop: 10 },
    headerSubtitle: { color: 'rgba(255,255,255,0.6)', fontSize: 16 },
    timelineItem: { flexDirection: 'row', gap: 20, marginBottom: 40 },
    lineIndicator: { alignItems: 'center' },
    dot: { width: 16, height: 16, borderRadius: 8, zIndex: 1 },
    verticalLine: { width: 2, flex: 1, backgroundColor: 'rgba(255,255,255,0.2)', marginVertical: 5 },
    card: { 
        flex: 1, 
        padding: 20, 
        borderRadius: 24, 
        borderWidth: 1, 
        borderColor: 'rgba(255,255,255,0.1)',
        ...Platform.select({ web: { backdropFilter: 'blur(10px)' } })
    },
    cardHeader: { flexDirection: 'row', gap: 15, alignItems: 'center', marginBottom: 15 },
    iconContainer: { width: 45, height: 45, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    anoText: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
    depthText: { color: 'rgba(255,255,255,0.5)', fontSize: 10, textTransform: 'uppercase', letterSpacing: 1 },
    tituloText: { color: '#FFF', fontSize: 18, fontWeight: '800' },
    instText: { fontSize: 14, fontWeight: 'bold', marginVertical: 4 },
    descText: { color: 'rgba(255,255,255,0.7)', fontSize: 13, lineHeight: 20 },
    footer: { marginTop: 40, alignItems: 'center', paddingBottom: 50 },
    footerText: { color: 'rgba(255,255,255,0.4)', fontSize: 12, fontStyle: 'italic' }
});