import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export interface User {
    name: string;
    email?: string;
    mobile?: string;
    addresses: Address[];
}

export interface Address {
    id: string;
    type: 'Home' | 'Work' | 'Other';
    name: string;
    line1: string;
    city: string;
    state: string;
    zip: string;
    mobile: string;
}

interface AuthContextType {
    user: User | null;
    isGuest: boolean;
    login: (userData: User) => void;
    logout: () => void;
    continueAsGuest: () => void;
    updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isGuest, setIsGuest] = useState(false);

    // Initialize from local storage
    useEffect(() => {
        const storedUser = localStorage.getItem('freshmart_user');
        const storedGuest = localStorage.getItem('freshmart_guest');

        if (storedUser) {
            setUser(JSON.parse(storedUser));
        } else if (storedGuest) {
            setIsGuest(true);
        }
    }, []);

    const login = (userData: User) => {
        setUser(userData);
        setIsGuest(false);
        localStorage.setItem('freshmart_user', JSON.stringify(userData));
        localStorage.removeItem('freshmart_guest');
    };

    const logout = () => {
        setUser(null);
        setIsGuest(false);
        localStorage.removeItem('freshmart_user');
        localStorage.removeItem('freshmart_guest');
    };

    const continueAsGuest = () => {
        setIsGuest(true);
        setUser(null);
        localStorage.setItem('freshmart_guest', 'true');
    };

    const updateUser = (data: Partial<User>) => {
        if (user) {
            const updated = { ...user, ...data };
            setUser(updated);
            localStorage.setItem('freshmart_user', JSON.stringify(updated));
        }
    };

    return (
        <AuthContext.Provider value={{ user, isGuest, login, logout, continueAsGuest, updateUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
