import { BlurView } from 'expo-blur';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ExternalLink, Github, Globe, X } from 'lucide-react-native';
import { Linking, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ModalScreen() {
    const router = useRouter();
    
    // Pegando os dados passados pelo router.push({ pathname: '/modal', params: {...} })
    const { title, description, link, category } = useLocalSearchParams<{ 
        title: string, 
        description: string, 
        link: string,
        category: string 
    }>();

    return (
        <View style={styles.container}>
            {/* O Blur preenche a tela toda atrás do card */}
            <BlurView intensity={Platform.OS === 'ios' ? 40 : 100} style={StyleSheet.absoluteFill} tint="dark" />
            
            <TouchableOpacity 
                style={StyleSheet.absoluteFill} 
                activeOpacity={1} 
                onPress={() => router.back()} 
            />

            <View style={styles.content}>
                {/* Indicador de fechar para o usuário (Android/iOS) */}
                <View style={styles.handle} />

                <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
                    <X color="rgba(255,255,255,0.5)" size={20} />
                </TouchableOpacity>

                <View style={styles.header}>
                    <Text style={styles.categoryText}>{category || 'PROJETO'}</Text>
                    <Text style={styles.title}>{title || 'Detalhes do Projeto'}</Text>
                </View>
                
                <Text style={styles.description}>
                    {description || "Explore os detalhes técnicos e a implementação deste projeto no link abaixo."}
                </Text>

                {link ? (
                    <TouchableOpacity 
                        style={styles.mainLink}
                        onPress={() => Linking.openURL(link)}
                        activeOpacity={0.8}
                    >
                        <View style={styles.iconCircle}>
                            {link.includes('github') ? <Github color="#fff" size={20} /> : <Globe color="#fff" size={20} />}
                        </View>
                        <View>
                            <Text style={styles.linkTitle}>Acessar Agora</Text>
                            <Text style={styles.linkUrl} numberOfLines={1}>{link.replace('https://', '')}</Text>
                        </View>
                        <ExternalLink color="rgba(255,255,255,0.3)" size={18} style={{ marginLeft: 'auto' }} />
                    </TouchableOpacity>
                ) : (
                    <Text style={styles.noLinkText}>Nenhum link disponível para este item.</Text>
                )}

                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>Voltar para o Início</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.4)' 
    },
    content: { 
        width: '90%', 
        backgroundColor: '#000c1d', // Azul marinho profundo
        borderRadius: 35, 
        padding: 25,
        borderWidth: 1,
        borderColor: 'rgba(0, 209, 255, 0.2)', // Brilho sutil do seu tom de azul
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 15 },
        shadowOpacity: 0.6,
        shadowRadius: 20,
        elevation: 10
    },
    handle: { width: 40, height: 4, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 2, marginBottom: 15 },
    closeBtn: { position: 'absolute', top: 20, right: 20, padding: 5 },
    header: { alignItems: 'center', marginBottom: 20 },
    categoryText: { color: '#00D1FF', fontSize: 10, fontWeight: '900', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 },
    title: { color: '#fff', fontSize: 24, fontWeight: '900', textAlign: 'center' },
    description: { color: 'rgba(255,255,255,0.6)', textAlign: 'center', fontSize: 15, lineHeight: 22, marginBottom: 25 },
    
    mainLink: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        padding: 15,
        borderRadius: 20,
        gap: 15,
        marginBottom: 20
    },
    iconCircle: { width: 45, height: 45, borderRadius: 15, backgroundColor: '#00D1FF', justifyContent: 'center', alignItems: 'center' },
    linkTitle: { color: '#fff', fontWeight: '700', fontSize: 16 },
    linkUrl: { color: 'rgba(255,255,255,0.4)', fontSize: 12 },
    noLinkText: { color: 'rgba(255,255,255,0.3)', fontStyle: 'italic', marginBottom: 20 },
    
    backButton: { padding: 10 },
    backButtonText: { color: 'rgba(255,255,255,0.4)', fontSize: 14, fontWeight: '600' }
});