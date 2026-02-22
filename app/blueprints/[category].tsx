import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Globe, Info, Layers, Monitor, ShieldCheck, Smartphone } from 'lucide-react-native';
import { MotiText, MotiView } from 'moti';
import React from 'react';
import {
    Dimensions,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { BLUEPRINT_MODELS } from '../../constants/layout';
import { useTheme } from '../../context/ThemeContext';

const { width } = Dimensions.get('window');

export default function BlueprintDetailScreen() {
    const { colors } = useTheme();
    const router = useRouter();
    
    // Captura os parâmetros passados pelo router.push
    const { category, title } = useLocalSearchParams();

    // BUSCA DE MODELOS (Correção da linha 28 com cast seguro)
    const models = (BLUEPRINT_MODELS as any)[category as string] || [];

    // Ícone dinâmico para o cabeçalho baseado na categoria
    const getHeaderIcon = () => {
        switch(category) {
            case 'admin': return <Monitor color={colors.tint} size={20} />;
            case 'mobile': return <Smartphone color={colors.tint} size={20} />;
            case 'landing': return <Globe color={colors.tint} size={20} />;
            case 'security': return <ShieldCheck color={colors.tint} size={20} />;
            default: return <Layers color={colors.tint} size={20} />;
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            
            {/* CABEÇALHO DA SEÇÃO */}
            <View style={styles.header}>
                <TouchableOpacity 
                    onPress={() => router.back()} 
                    style={[styles.backBtn, { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }]}
                >
                    <ChevronLeft color={colors.text} size={24} />
                </TouchableOpacity>
                
                <View style={styles.headerTextContainer}>
                    <View style={styles.titleRow}>
                        {getHeaderIcon()}
                        <MotiText 
                            from={{ opacity: 0, translateX: -10 }}
                            animate={{ opacity: 1, translateX: 0 }}
                            style={[styles.headerTitle, { color: colors.text }]}
                        >
                            {title || 'Modelos'}
                        </MotiText>
                    </View>
                    <Text style={[styles.headerSub, { color: colors.subtext }]}>
                        {models.length} blueprints de alta performance
                    </Text>
                </View>
            </View>

            <ScrollView 
                contentContainerStyle={styles.scrollContainer}
                showsVerticalScrollIndicator={false}
            >
                {models.length > 0 ? (
                    models.map((item: any, index: number) => (
                        <MotiView 
                            key={item.id}
                            from={{ opacity: 0, scale: 0.9, translateY: 30 }}
                            animate={{ opacity: 1, scale: 1, translateY: 0 }}
                            transition={{ delay: index * 100, type: 'timing', duration: 500 }}
                            style={[styles.modelCard, { backgroundColor: colors.card, borderColor: colors.border }]}
                        >
                            {/* IMAGEM DO LAYOUT */}
                            <View style={styles.imageWrapper}>
                                <Image 
                                    source={{ uri: item.image }} 
                                    style={styles.cardImage} 
                                    contentFit="cover" 
                                    transition={500}
                                />
                                <View style={[styles.imageOverlay, { backgroundColor: 'rgba(0,0,0,0.1)' }]} />
                            </View>
                            
                            <View style={styles.cardContent}>
                                <Text style={[styles.modelName, { color: colors.text }]}>{item.title}</Text>
                                <Text style={[styles.modelDesc, { color: colors.subtext }]}>{item.description}</Text>
                                
                                {/* TAGS/FEATURES */}
                                <View style={styles.featureContainer}>
                                    {item.features?.map((feature: string, fIdx: number) => (
                                        <View key={fIdx} style={[styles.featureBadge, { backgroundColor: colors.spotlight }]}>
                                            <Text style={[styles.featureText, { color: colors.tint }]}>{feature}</Text>
                                        </View>
                                    ))}
                                </View>

                                {/* BOTÃO DE AÇÃO */}
                                <TouchableOpacity 
                                    activeOpacity={0.8}
                                    style={[styles.ctaButton, { backgroundColor: colors.tint }]}
                                    onPress={() => alert(`Solicitação enviada para: ${item.title}`)}
                                >
                                    <Layers color="#fff" size={18} />
                                    <Text style={styles.ctaText}>Visualizar Blueprint</Text>
                                </TouchableOpacity>
                            </View>
                        </MotiView>
                    ))
                ) : (
                    /* ESTADO VAZIO */
                    <MotiView 
                        from={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        style={styles.emptyContainer}
                    >
                        <Info color={colors.subtext} size={48} opacity={0.3} />
                        <Text style={[styles.emptyText, { color: colors.subtext }]}>
                            Ainda estamos refinando os modelos de {title}.{"\n"}
                            Volte em breve para novidades!
                        </Text>
                    </MotiView>
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 25,
        paddingTop: Platform.OS === 'ios' ? 60 : 50,
        paddingBottom: 25,
    },
    backBtn: { 
        width: 50, 
        height: 50, 
        borderRadius: 18, 
        justifyContent: 'center', 
        alignItems: 'center', 
    },
    headerTextContainer: { flex: 1, marginLeft: 18 },
    titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    headerTitle: { fontSize: 22, fontWeight: '900', letterSpacing: -0.5 },
    headerSub: { fontSize: 13, marginTop: 4, opacity: 0.6 },
    
    scrollContainer: { padding: 25, paddingBottom: 120 },
    
    modelCard: { 
        borderRadius: 32, 
        borderWidth: 1, 
        marginBottom: 30, 
        overflow: 'hidden',
        elevation: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
    },
    imageWrapper: { width: '100%', height: 210, position: 'relative' },
    cardImage: { width: '100%', height: '100%' },
    imageOverlay: { ...StyleSheet.absoluteFillObject },
    
    cardContent: { padding: 22 },
    modelName: { fontSize: 19, fontWeight: '800', marginBottom: 8 },
    modelDesc: { fontSize: 14, lineHeight: 20, marginBottom: 18, opacity: 0.8 },
    
    featureContainer: { 
        flexDirection: 'row', 
        flexWrap: 'wrap', 
        gap: 8, 
        marginBottom: 25 
    },
    featureBadge: { 
        paddingHorizontal: 12, 
        paddingVertical: 6, 
        borderRadius: 10,
    },
    featureText: { fontSize: 10, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 0.5 },
    
    ctaButton: { 
        flexDirection: 'row', 
        height: 56, 
        borderRadius: 18, 
        justifyContent: 'center', 
        alignItems: 'center', 
        gap: 12,
    },
    ctaText: { color: '#fff', fontWeight: '900', fontSize: 15 },

    emptyContainer: { 
        alignItems: 'center', 
        justifyContent: 'center',
        marginTop: 120, 
        paddingHorizontal: 40 
    },
    emptyText: { 
        textAlign: 'center', 
        marginTop: 20, 
        fontSize: 15, 
        lineHeight: 22,
        opacity: 0.6
    }
});