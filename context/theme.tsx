// context/Theme.tsx

// Cores de destaque baseadas no seu briefing
const oceanBlue = '#007AFF'; // Azul vibrante para Dev/Links
const sandLight = '#F5F5DC'; // Tom de areia para o Light Mode
const deepSea = '#000814';   // Azul quase preto para o Dark Mode

export const Colors = {
  light: {
    text: '#1A1C1E',          // Texto quase preto para leitura
    background: '#FAF9F6',    // Areia bem claro/Off-white
    tint: oceanBlue,          // Destaque em azul
    icon: '#4A4A4A',
    tabIconDefault: '#999999',
    tabIconSelected: oceanBlue,
    card: '#FFFFFF',          // Cards brancos para contraste na areia
    border: '#E1E1E1',
    subtext: '#636366',
    spotlight: 'rgba(0, 122, 255, 0.05)', // Brilho azul suave
  },
  dark: {
    text: '#ECEFF4',          // Texto claro levemente azulado
    background: deepSea,      // Fundo oceano profundo
    tint: '#00D1FF',          // Azul ciano para destacar no escuro (vibe Surf/Tech)
    icon: '#8E9AAF',
    tabIconDefault: '#4A5568',
    tabIconSelected: '#00D1FF',
    card: '#001D3D',          // Card azul marinho escuro
    border: '#003566',
    subtext: '#A0AEC0',
    spotlight: 'rgba(0, 209, 255, 0.1)', // Brilho ciano
  },
};