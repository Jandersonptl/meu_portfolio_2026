import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Camera, Code2, ExternalLink, Info, Waves, X } from 'lucide-react-native';
import { AnimatePresence, MotiView } from 'moti';
import React, { useMemo, useState } from 'react';
import {
    Dimensions,
    FlatList,
    Linking,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { PORTFOLIO_DATA } from '../../constants/data';
import { useTheme } from '../../context/ThemeContext';

const { width, height } = Dimensions.get('window');
const COLUMN_WIDTH = width / 2 - 20;

export default function GalleryScreen() {
    const { colors } = useTheme();
    const [activeNicho, setActiveNicho] = useState('SURF');
    const [selectedItem, setSelectedItem] = useState<any>(null);

    const filteredData = useMemo(() => {
        return PORTFOLIO_DATA.filter(item => {
            if (activeNicho === 'SURF') return item.category === 'SURF';
            if (activeNicho === 'PHOTO') return item.category === 'PHOTO';
            if (activeNicho === 'PROJECTS') return item.category === 'DEV';
            return true;
        });
    }, [activeNicho]);

    const NichoTab = ({ id, label, Icon }: { id: string, label: string, Icon: any }) => {
        const isActive = activeNicho === id;
        return (
            <TouchableOpacity 
                onPress={() => setActiveNicho(id)}
                style={[styles.tab, isActive && { backgroundColor: colors.tint }]}
            >
                <Icon size={18} color={isActive ? '#fff' : colors.subtext} />
                <Text style={[styles.tabText, { color: isActive ? '#fff' : colors.subtext }]}>
                    {label}
                </Text>
            </TouchableOpacity>
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Header de Filtros */}
            <View style={styles.header}>
                <NichoTab id="SURF" label="Surf" Icon={Waves} />
                <NichoTab id="PHOTO" label="Lente" Icon={Camera} />
                <NichoTab id="PROJECTS" label="Projetos" Icon={Code2} />
            </View>

            <FlatList
                data={filteredData}
                key={activeNicho}
                numColumns={2}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                renderItem={({ item, index }) => (
                    <MotiView
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', duration: 500, delay: index * 50 }}
                    >
                        <TouchableOpacity 
                            activeOpacity={0.9}
                            onPress={() => setSelectedItem(item)}
                            style={[styles.card, { backgroundColor: colors.card }]}
                        >
                            <Image source={{ uri: item.image }} style={styles.cardImage} contentFit="cover" transition={500} />
                            <LinearGradient colors={['transparent', 'rgba(0,8,20,0.8)']} style={styles.cardOverlay}>
                                <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </MotiView>
                )}
            />

            {/* MODAL FULLSCREEN */}
            <Modal visible={!!selectedItem} transparent animationType="fade" statusBarTranslucent>
                <View style={styles.modalOverlay}>
                    <AnimatePresence>
                        {selectedItem && (
                            <MotiView 
                                from={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                style={{ flex: 1 }}
                            >
                                <Image source={{ uri: selectedItem.image }} style={styles.fullImage} contentFit="cover" />
                                
                                <TouchableOpacity style={styles.closeBtn} onPress={() => setSelectedItem(null)}>
                                    <X color="#fff" size={28} />
                                </TouchableOpacity>

                                <LinearGradient colors={['transparent', '#000814']} style={styles.modalGradient}>
                                    <ScrollView showsVerticalScrollIndicator={false} style={styles.modalScroll}>
                                        <View style={styles.modalHeaderRow}>
                                            <Info color={colors.tint} size={16} />
                                            <Text style={styles.modalMomentText}>
                                                {selectedItem.category === 'DEV' ? 'PROJETO & CÓDIGO' : 'O MOMENTO'}
                                            </Text>
                                        </View>
                                        
                                        <Text style={styles.modalTitle}>{selectedItem.title}</Text>
                                        
                                        <Text style={styles.modalDesc}>
                                            {selectedItem.description || "Explorando os limites entre a técnica e a arte visual."}
                                        </Text>

                                        {/* Botão de Link Dinâmico */}
                                        {selectedItem.link && (
                                            <TouchableOpacity 
                                                style={[styles.linkButton, { backgroundColor: colors.tint }]}
                                                onPress={() => Linking.openURL(selectedItem.link)}
                                                activeOpacity={0.8}
                                            >
                                                <ExternalLink color="#fff" size={20} />
                                                <Text style={styles.linkButtonText}>Ver Projeto Online</Text>
                                            </TouchableOpacity>
                                        )}

                                        <View style={{ height: 60 }} />
                                    </ScrollView>
                                </LinearGradient>
                            </MotiView>
                        )}
                    </AnimatePresence>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { 
        flexDirection: 'row', 
        justifyContent: 'center', 
        paddingTop: Platform.OS === 'ios' ? 60 : 40,
        paddingBottom: 20,
        gap: 10
    },
    tab: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        paddingHorizontal: 16, 
        paddingVertical: 10, 
        borderRadius: 25, 
        gap: 8,
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)'
    },
    tabText: { fontWeight: '700', fontSize: 13 },
    listContent: { paddingHorizontal: 12, paddingBottom: 100 },
    card: { 
        width: COLUMN_WIDTH, 
        height: COLUMN_WIDTH * 1.5, 
        margin: 8, 
        borderRadius: 24, 
        overflow: 'hidden',
        ...Platform.select({
            ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 10 },
            android: { elevation: 6 }
        })
    },
    cardImage: { width: '100%', height: '100%' },
    cardOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', justifyContent: 'flex-end', padding: 15 },
    cardTitle: { color: '#fff', fontSize: 12, fontWeight: '800', textTransform: 'uppercase' },

    // Modal Styles
    modalOverlay: { flex: 1, backgroundColor: '#000' },
    fullImage: { width: width, height: height * 0.7 },
    closeBtn: { 
        position: 'absolute', 
        top: 50, 
        right: 20, 
        zIndex: 10, 
        backgroundColor: 'rgba(0,0,0,0.5)', 
        padding: 10, 
        borderRadius: 30 
    },
    modalGradient: { position: 'absolute', bottom: 0, width: width, height: height * 0.5, paddingHorizontal: 25 },
    modalScroll: { marginTop: 20 },
    modalHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
    modalMomentText: { color: '#00D1FF', fontWeight: '900', fontSize: 11, letterSpacing: 1.5 },
    modalTitle: { color: '#fff', fontSize: 32, fontWeight: '900', marginBottom: 15 },
    modalDesc: { color: 'rgba(255,255,255,0.7)', fontSize: 16, lineHeight: 24 },
    
    // Estilo do Botão de Link
    linkButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        paddingVertical: 18,
        borderRadius: 20,
        marginTop: 25,
        shadowColor: '#00D1FF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 5
    },
    linkButtonText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 1
    }
});