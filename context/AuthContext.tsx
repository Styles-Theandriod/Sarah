// context/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { SavingGoal, User } from "../types";

type AuthContextType = {
  user: User | null;
  savings: SavingGoal[];
  signIn: (name: string) => Promise<void>;
  signOut: () => Promise<void>;
  addSaving: (payload: { title: string; target: number }) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [savings, setSavings] = useState<SavingGoal[]>([]);

  useEffect(() => {
    // load from storage
    (async () => {
      try {
        const rawUser = await AsyncStorage.getItem("@sarah_user");
        const rawSavings = await AsyncStorage.getItem("@sarah_savings");
        if (rawUser) setUser(JSON.parse(rawUser));
        if (rawSavings) setSavings(JSON.parse(rawSavings));
      } catch (err) {
        console.warn("Failed to load storage", err);
      }
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("@sarah_savings", JSON.stringify(savings));
  }, [savings]);

  const signIn = async (name: string) => {
    const u: User = { id: `user_${Date.now()}`, name };
    setUser(u);
    await AsyncStorage.setItem("@sarah_user", JSON.stringify(u));
  };

  const signOut = async () => {
    setUser(null);
    await AsyncStorage.removeItem("@sarah_user");
  };

  const addSaving = (payload: { title: string; target: number }) => {
    const newGoal: SavingGoal = {
      id: `goal_${Date.now()}`,
      title: payload.title || "Untitled",
      target: payload.target || 0,
      saved: 0,
      createdAt: Date.now(),
    };
    setSavings((s) => [newGoal, ...s]);
  };

  return (
    <AuthContext.Provider value={{ user, savings, signIn, signOut, addSaving }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
