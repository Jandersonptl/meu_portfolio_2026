import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

// No Expo, usamos process.env para ler o arquivo .env
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

// Log de segurança para você ver no terminal se as chaves carregaram
if (!supabaseUrl || !supabaseAnonKey) {
    console.log("⚠️ AVISO: Variáveis de ambiente não detectadas!");
} else {
    console.log("✅ Variáveis de ambiente carregadas com sucesso!");
}

export const supabase = createClient(
    supabaseUrl || '',
    supabaseAnonKey || '',
    {
        auth: {
            storage: AsyncStorage,
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: false,
        },
    }
);