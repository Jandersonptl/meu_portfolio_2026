import { Tabs } from 'expo-router';
import { Camera, Code, GraduationCap, Waves } from 'lucide-react-native';
import { Platform } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

export default function TabLayout() {
    const { colors } = useTheme();

    return (
        <Tabs
            screenOptions={{
                // DESATIVADO: Remove a barra superior nativa (o "Meu Flow")
                headerShown: false, 

                // Estilização da Tab Bar (Fundo)
                tabBarActiveTintColor: colors.tint,
                tabBarInactiveTintColor: colors.tabIconDefault,
                tabBarStyle: {
                    backgroundColor: colors.background,
                    borderTopWidth: 1,
                    borderTopColor: colors.border,
                    height: Platform.OS === 'ios' ? 90 : 70,
                    paddingBottom: Platform.OS === 'ios' ? 30 : 12,
                    paddingTop: 8,
                    elevation: 0,
                    // Deixa a barra levemente translúcida ou integrada ao tema
                    position: 'absolute', 
                    borderTopLeftRadius: 20,
                    borderTopRightRadius: 20,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Feed',
                    tabBarIcon: ({ color }) => <Waves size={26} color={color} />,
                }}
            />
            
            <Tabs.Screen
                name="dev"
                options={{
                    title: 'Projetos',
                    tabBarIcon: ({ color }) => <Code size={26} color={color} />,
                }}
            />

            <Tabs.Screen
                name="formacao"
                options={{
                    title: 'Jornada',
                    tabBarIcon: ({ color }) => <GraduationCap size={26} color={color} />,
                }}
            />

            <Tabs.Screen
                name="gallery"
                options={{
                    title: 'Lente',
                    tabBarIcon: ({ color }) => <Camera size={26} color={color} />,
                }}
            />
        </Tabs>
    );
}