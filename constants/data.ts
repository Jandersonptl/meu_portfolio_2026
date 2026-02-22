export type Category = 'DEV' | 'PHOTO' | 'SURF';

export interface PortfolioItem {
    id: string;
    category: Category;
    title: string;
    description: string;
    image: string;
    tags: string[];
    link?: string; // <-- 1. Adicionado aqui como opcional (?)
}

export const PORTFOLIO_DATA: PortfolioItem[] = [
    {
        id: '1',
        category: 'DEV',
        title: 'Multi-platform Portfolio',
        description: 'React + TypeScript + Expo Router',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c',
        tags: ['React', 'TS', 'Expo'],
        link: 'https://github.com/seu-usuario/projeto', // <-- 2. Removido o '?' daqui, usa-se apenas ':'
    },
    {
        id: '2',
        category: 'PHOTO',
        title: 'Deep Blue',
        description: '35mm shots of the Atlantic Ocean',
        image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0',
        tags: ['35mm', 'Analog'],
        // Fotos não precisam de link, o TS aceita pois é opcional na interface
    },
    {
        id: '3',
        category: 'SURF',
        title: 'Morning Session',
        description: 'Perfect pointbreak in Saquarema',
        image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f',
        tags: ['Longboard', 'Travel'],
    },
];