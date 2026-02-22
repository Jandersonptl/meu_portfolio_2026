import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext({
    companyId: null,
    user: null,
    loading: true,
});

export const AuthProvider = ({ children }: any) => {
    const [user, setUser] = useState(null);
    const [companyId, setCompanyId] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Aqui depois faremos a lógica de persistir a sessão
        // Por enquanto, vamos simular que pegamos o ID da empresa no login
        setLoading(false);
    }, []);

    return (
        <AuthContext.Provider value={{ user, companyId, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);