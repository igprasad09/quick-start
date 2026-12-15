import { atom } from 'jotai';

// Global user state (e.g. from Firebase Auth or backend)
export const userAtom = atom(null);

// Simple example atom to verify/test Jotai state anywhere
export const countAtom = atom(0);
