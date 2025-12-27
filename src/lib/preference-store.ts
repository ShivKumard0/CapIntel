import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = "Equity Research" | "IB Analyst" | "Corp Finance" | null;

interface PreferenceState {
    role: UserRole;
    sectors: string[];
    setRole: (role: UserRole) => void;
    toggleSector: (sector: string) => void;
    isOnboarded: boolean;
    completeOnboarding: () => void;
}

export const usePreferenceStore = create<PreferenceState>()(
    persist(
        (set) => ({
            role: null,
            sectors: [],
            isOnboarded: false,
            setRole: (role) => set({ role }),
            toggleSector: (sector) =>
                set((state) => {
                    const exists = state.sectors.includes(sector);
                    return {
                        sectors: exists
                            ? state.sectors.filter((s) => s !== sector)
                            : [...state.sectors, sector],
                    };
                }),
            completeOnboarding: () => set({ isOnboarded: true }),
        }),
        {
            name: 'capintel-preferences',
        }
    )
);
