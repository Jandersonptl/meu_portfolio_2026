import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient'; // Recomendado para garantir leitura do texto
import { useRouter } from 'expo-router';
import {
    ChevronRight,
    Cpu,
    GraduationCap,
    Layout,
    Menu,
    Monitor,
    ShieldCheck,
    Smartphone,
    X, Zap
} from 'lucide-react-native';
import { MotiText, MotiView } from 'moti';
import React, { useState } from 'react';
import {
    Dimensions,
    ImageBackground // Adicionado para o background
    ,





    Modal,
    Platform, ScrollView, StyleSheet,
    Text, TouchableOpacity, View
} from 'react-native';
import { PORTFOLIO_DATA } from '../../constants/data';
import { useTheme } from '../../context/ThemeContext';

const { width, height } = Dimensions.get('window');

// Componente de Barra de Skill Animada
const SkillBar = ({ label, progress, color, delay }: any) => (
    <View style={styles.skillWrapper}>
        <View style={styles.skillInfo}>
            <Text style={styles.skillLabel}>{label}</Text>
            <Text style={[styles.skillPercent, { color }]}>{progress}%</Text>
        </View>
        <View style={styles.skillTrack}>
            <MotiView
                from={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ type: 'timing', duration: 1500, delay }}
                style={[styles.skillFill, { backgroundColor: color }]}
            />
        </View>
    </View>
);

export default function DeepSeaIndex() {
    const { colors } = useTheme();
    const router = useRouter();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isStackModalOpen, setIsStackModalOpen] = useState(false);

    const skills = [
        { label: 'Frontend / Mobile', progress: 90, color: '#00D1FF', delay: 200 },
        { label: 'Backend / Architecture', progress: 70, color: '#0077B6', delay: 400 },
        { label: 'Cyber Security', progress: 79, color: '#FF0055', delay: 600 },
        { label: 'Data Analysis / BI', progress: 85, color: '#00B4D8', delay: 800 },
    ];

    const STACK_DETAILS = [
        { title: 'Frontend / Mobile', desc: 'Interfaces de alta performance com React Native e Next.js.', techs: 'React, Expo, Tailwind' },
        { title: 'Backend / Architecture', desc: 'APIs escaláveis e segurança de dados robusta.', techs: 'Node.js, PostgreSQL, Firebase' },
        { title: 'Cyber Security', desc: 'Proteção ofensiva e análise de vulnerabilidades.', techs: 'Pentest, OWASP, Kali' },
        { title: 'Data Analysis / BI', desc: 'Inteligência de dados para tomada de decisão.', techs: 'Power BI, SQL, Python' },
    ];

    return (
        <View style={styles.container}>
            <ImageBackground 
                source={{ uri: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?q=80&w=2000' }} 
                style={StyleSheet.absoluteFill}
                resizeMode="cover"
            >
                {/* Overlay escuro para garantir contraste com o texto */}
                <LinearGradient
                    colors={['rgba(0,8,20,0.7)', 'rgba(0,8,20,0.85)', '#000814']}
                    style={StyleSheet.absoluteFill}
                />

                {/* NAV BAR */}
                <View style={styles.navBar}>
                    <MotiView from={{ opacity: 0, translateX: -20 }} animate={{ opacity: 1, translateX: 0 }}>
                        <Text style={[styles.logo, { color: colors.text }]}>
                            JANDERSON<Text style={{color: colors.tint}}>.DEV</Text>
                        </Text>
                    </MotiView>
                    <TouchableOpacity 
                        style={[styles.menuBtn, { backgroundColor: 'rgba(255,255,255,0.1)' }]}
                        onPress={() => setIsMenuOpen(true)}
                    >
                        <Menu color={colors.tint} size={22} />
                    </TouchableOpacity>
                </View>

                <ScrollView 
                    contentContainerStyle={styles.scrollContent} 
                    showsVerticalScrollIndicator={false}
                >
                    {/* HERO SECTION */}
                    <View style={styles.heroSection}>
                        <View style={styles.profileContainer}>
                            <MotiView 
                                animate={{ scale: [1, 1.05, 1], rotate: ['0deg', '2deg', '0deg'] }}
                                transition={{ loop: true, duration: 4000, type: 'timing' }}
                                style={[styles.profileRing, { borderColor: colors.tint }]}
                            >
                                {/* IMAGEM DE PERFIL DO ARQUIVO LOCAL */}
                                <Image 
                                    source={require('../../assets/images/perfil1.png')} 
                                    style={styles.profileImg}
                                    contentFit="cover"
                                />
                            </MotiView>
                            <View style={[styles.statusBadge, { backgroundColor: '#000814' }]}>
                                <View style={styles.onlineDot} />
                                <Text style={styles.statusText}>DISPONÍVEL</Text>
                            </View>
                        </View>
                        
                        <MotiText style={[styles.greeting, { color: colors.text }]}>Olá, eu sou o Janderson</MotiText>
                        <Text style={[styles.bio, { color: colors.subtext }]}>
                            Arquiteto de Soluções Digitais e Especialista em Segurança.
                        </Text>

                        <View style={styles.quickStats}>
                            <View style={styles.statItem}>
                                <Text style={[styles.statValue, { color: colors.tint }]}>15+</Text>
                                <Text style={styles.statLabel}>Projetos</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={[styles.statValue, { color: colors.tint }]}>04+</Text>
                                <Text style={styles.statLabel}>Stacks</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={[styles.statValue, { color: colors.tint }]}>24/7</Text>
                                <Text style={styles.statLabel}>Suporte</Text>
                            </View>
                        </View>
                    </View>

                    {/* SKILLS SECTION */}
                    <View style={styles.sectionContainer}>
                        <View style={styles.sectionHeader}>
                            <Cpu size={18} color={colors.tint} />
                            <Text style={[styles.sectionTitle, { color: colors.text }]}>Core Intelligence</Text>
                        </View>
                        
                        <View style={[styles.cardContainer, { backgroundColor: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.1)' }]}>
                            {skills.map((skill, index) => (
                                <SkillBar key={index} {...skill} />
                            ))}

                            <TouchableOpacity 
                                style={styles.viewMoreStacks}
                                onPress={() => setIsStackModalOpen(true)}
                            >
                                <Text style={[styles.viewMoreStacksText, { color: colors.tint }]}>DETALHAR EXPERTISE</Text>
                                <ChevronRight size={14} color={colors.tint} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* PROJETOS SECTION */}
                    <View style={styles.sectionContainer}>
                        <View style={styles.sectionHeader}>
                            <Zap size={18} color={colors.tint} />
                            <Text style={[styles.sectionTitle, { color: colors.text }]}>Projetos Ativos</Text>
                        </View>
                        
                        <ScrollView 
                            horizontal 
                            showsHorizontalScrollIndicator={false} 
                            decelerationRate="fast"
                            contentContainerStyle={{ gap: 15 }}
                        >
                            {PORTFOLIO_DATA.map((item) => (
                                <TouchableOpacity 
                                    key={item.id} 
                                    style={[styles.projectCard, { backgroundColor: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.1)' }]}
                                    onPress={() => router.push('/(tabs)/gallery')}
                                >
                                    <Image source={{ uri: item.image }} style={styles.projectImage} contentFit="cover" />
                                    <View style={styles.projectOverlay}>
                                        <Text style={styles.projectCat}>{item.category}</Text>
                                        <Text style={styles.projectTitle} numberOfLines={1}>{item.title}</Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>

                    <TouchableOpacity 
                        style={[styles.mainActionBtn, { backgroundColor: colors.tint }]}
                        onPress={() => router.push('/formacao')}
                    >
                        <GraduationCap color="#fff" size={20} />
                        <Text style={styles.mainActionText}>Ver Trajetória Completa</Text>
                        <ChevronRight color="#fff" size={18} />
                    </TouchableOpacity>

                </ScrollView>
            </ImageBackground>

            {/* MODAL MENU */}
            <Modal visible={isMenuOpen} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <MotiView 
                        from={{ opacity: 0, translateY: 100 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        style={[styles.menuContent, { backgroundColor: '#000d1a' }]}
                    >
                        <View style={styles.modalHeader}>
                            <View>
                                <Text style={[styles.menuTitle, { color: colors.text }]}>Soluções & Layouts</Text>
                                <Text style={{ color: colors.subtext, fontSize: 12 }}>Explore modelos para seu sistema</Text>
                            </View>
                            <TouchableOpacity onPress={() => setIsMenuOpen(false)}>
                                <X color={colors.text} size={24} />
                            </TouchableOpacity>
                        </View>
                        
                        <ScrollView showsVerticalScrollIndicator={false}>
                            <Text style={styles.categoryLabel}>BLUEPRINTS DISPONÍVEIS</Text>
                            
                            {[
                                { id: 'admin', title: 'Painéis Administrativos', sub: 'Dashboards, ERPs e BI', icon: <Monitor color="#00D1FF" size={20}/>, bg: 'rgba(0, 209, 255, 0.1)' },
                                { id: 'mobile', title: 'Aplicativos Mobile', sub: 'iOS & Android Nativo', icon: <Smartphone color="#FF0055" size={20}/>, bg: 'rgba(255, 0, 85, 0.1)' },
                                { id: 'landing', title: 'Landing Pages', sub: 'Conversão & SEO', icon: <Layout color="#00FF88" size={20}/>, bg: 'rgba(0, 255, 136, 0.1)' },
                                { id: 'security', title: 'Segurança & Dados', sub: 'Logs e Monitoramento', icon: <ShieldCheck color="#FFB800" size={20}/>, bg: 'rgba(255, 184, 0, 0.1)' }
                            ].map((item, idx) => (
                                <TouchableOpacity 
                                    key={idx} 
                                    style={styles.menuItem} 
                                    onPress={() => {
                                        setIsMenuOpen(false);
                                        router.push({
                                            pathname: "/blueprints/[category]",
                                            params: { category: item.id, title: item.title }
                                        });
                                    }}
                                >
                                    <View style={styles.menuItemLeft}>
                                        <View style={[styles.iconBox, { backgroundColor: item.bg }]}>
                                            {item.icon}
                                        </View>
                                        <View>
                                            <Text style={[styles.menuItemText, { color: colors.text }]}>{item.title}</Text>
                                            <Text style={styles.menuItemSub}>{item.sub}</Text>
                                        </View>
                                    </View>
                                    <ChevronRight color={colors.subtext} size={16} />
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </MotiView>
                </View>
            </Modal>

            {/* MODAL STACKS */}
            <Modal visible={isStackModalOpen} transparent animationType="fade">
                <View style={styles.modalOverlay}>
                    <MotiView 
                        from={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        style={[styles.stackDetailsContent, { backgroundColor: '#000d1a' }]}
                    >
                        <View style={styles.modalHeader}>
                            <Text style={[styles.modalTitle, { color: colors.text }]}>Expertise Técnica</Text>
                            <TouchableOpacity onPress={() => setIsStackModalOpen(false)}>
                                <X color={colors.text} size={24} />
                            </TouchableOpacity>
                        </View>
                        <ScrollView showsVerticalScrollIndicator={false}>
                            {STACK_DETAILS.map((item, idx) => (
                                <View key={idx} style={styles.stackDetailCard}>
                                    <Text style={[styles.detailTitle, { color: colors.tint }]}>{item.title}</Text>
                                    <Text style={[styles.detailDesc, { color: colors.subtext }]}>{item.desc}</Text>
                                    <Text style={styles.techText}>• {item.techs}</Text>
                                </View>
                            ))}
                        </ScrollView>
                    </MotiView>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#000' },
    navBar: { 
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', 
        paddingHorizontal: 25, paddingTop: Platform.OS === 'ios' ? 60 : 40, height: 110,
    },
    logo: { fontSize: 18, fontWeight: '900', letterSpacing: -1 },
    menuBtn: { width: 45, height: 45, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
    scrollContent: { paddingBottom: 120 },
    
    // HERO
    heroSection: { alignItems: 'center', paddingHorizontal: 25, marginBottom: 20 },
    profileContainer: { position: 'relative', marginBottom: 15 },
    profileRing: { width: 110, height: 110, borderRadius: 55, borderWidth: 2, padding: 4 },
    profileImg: { width: '100%', height: '100%', borderRadius: 50 },
    statusBadge: { 
        position: 'absolute', bottom: 0, right: -5, flexDirection: 'row', alignItems: 'center', 
        paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' 
    },
    onlineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#00FF88', marginRight: 5 },
    statusText: { color: '#fff', fontSize: 8, fontWeight: '900' },
    greeting: { fontSize: 24, fontWeight: '900', marginTop: 10 },
    bio: { fontSize: 14, textAlign: 'center', marginTop: 8, opacity: 0.8, paddingHorizontal: 30 },
    quickStats: { flexDirection: 'row', width: '100%', justifyContent: 'space-around', marginTop: 25 },
    statItem: { alignItems: 'center' },
    statValue: { fontSize: 18, fontWeight: '900' },
    statLabel: { color: 'rgba(255,255,255,0.4)', fontSize: 10, textTransform: 'uppercase', marginTop: 2 },

    // SKILLS
    sectionContainer: { marginTop: 30, paddingHorizontal: 25 },
    sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 15 },
    sectionTitle: { fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },
    cardContainer: { padding: 20, borderRadius: 24, borderWidth: 1 },
    skillWrapper: { marginBottom: 15 },
    skillInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
    skillLabel: { color: '#fff', fontSize: 12, fontWeight: '600' },
    skillPercent: { fontSize: 12, fontWeight: '900' },
    skillTrack: { height: 6, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 3, overflow: 'hidden' },
    skillFill: { height: '100%', borderRadius: 3 },
    viewMoreStacks: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 10, paddingTop: 15, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)', gap: 5 },
    viewMoreStacksText: { fontSize: 10, fontWeight: '900', letterSpacing: 1 },

    // PROJECTS
    projectCard: { width: 220, height: 140, borderRadius: 20, overflow: 'hidden', borderWidth: 1 },
    projectImage: { width: '100%', height: '100%', opacity: 0.6 },
    projectOverlay: { position: 'absolute', bottom: 15, left: 15, right: 15 },
    projectCat: { color: '#00D1FF', fontSize: 10, fontWeight: '900', textTransform: 'uppercase' },
    projectTitle: { color: '#fff', fontSize: 14, fontWeight: '800', marginTop: 2 },
    mainActionBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginHorizontal: 25, marginTop: 40, height: 60, borderRadius: 20, gap: 12 },
    mainActionText: { color: '#fff', fontWeight: '900', fontSize: 15 },

    // MODAL COMMON
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.85)', justifyContent: 'flex-end', alignItems: 'center' },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
    modalTitle: { fontSize: 20, fontWeight: '900' },
    
    // MENU CONTENT
    menuContent: { width: '100%', height: '80%', padding: 25, borderTopLeftRadius: 40, borderTopRightRadius: 40, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
    menuTitle: { fontSize: 22, fontWeight: '900' },
    categoryLabel: { fontSize: 10, fontWeight: '900', color: 'rgba(255,255,255,0.3)', letterSpacing: 1.5, marginBottom: 15, marginTop: 10 },
    menuItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
    menuItemLeft: { flexDirection: 'row', alignItems: 'center', gap: 15 },
    iconBox: { width: 42, height: 42, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    menuItemText: { fontSize: 16, fontWeight: '700' },
    menuItemSub: { fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 2 },

    // STACK MODAL
    stackDetailsContent: { width: '90%', height: '60%', padding: 25, borderRadius: 30, marginBottom: 'auto', marginTop: 'auto', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
    stackDetailCard: { marginBottom: 20, paddingBottom: 15, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
    detailTitle: { fontSize: 16, fontWeight: '800', marginBottom: 5 },
    detailDesc: { fontSize: 13, lineHeight: 18, marginBottom: 8 },
    techText: { fontSize: 11, fontWeight: '700', color: 'rgba(255,255,255,0.5)' }
});