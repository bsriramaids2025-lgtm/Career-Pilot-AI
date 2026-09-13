// src/context/AppContext.tsx
import React, { createContext, useReducer, useContext, ReactNode, Dispatch } from 'react';

export type AppState = {
  resumeText: string;
  parsedProfile: any | null;
  predictions: any | null;
  targetRole: string;
  skillList: Array<{ name: string; proficiency: number; category: string; level: string }>;
  roadmapStage: number;
  theme: 'light' | 'dark';
  showGalaxy: boolean;
};

const initialState: AppState = {
  resumeText: '',
  parsedProfile: null,
  predictions: null,
  targetRole: 'Software / Machine Learning Engineer',
  skillList: [],
  roadmapStage: 0,
  theme: 'dark',
  showGalaxy: true,
};

type Action =
  | { type: 'SET_RESUME_TEXT'; payload: string }
  | { type: 'SET_PARSED_PROFILE'; payload: any }
  | { type: 'SET_PREDICTIONS'; payload: any }
  | { type: 'SET_TARGET_ROLE'; payload: string }
  | { type: 'ADD_SKILL'; payload: { name: string; proficiency: number; category: string; level: string } }
  | { type: 'UPDATE_SKILL'; payload: { name: string; updates: Partial<{ proficiency: number; category: string; level: string }> } }
  | { type: 'SET_ROADMAP_STAGE'; payload: number }
  | { type: 'TOGGLE_THEME' }
  | { type: 'TOGGLE_GALAXY' };

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_RESUME_TEXT':
      return { ...state, resumeText: action.payload };
    case 'SET_PARSED_PROFILE':
      return { ...state, parsedProfile: action.payload };
    case 'SET_PREDICTIONS':
      return { ...state, predictions: action.payload };
    case 'SET_TARGET_ROLE':
      return { ...state, targetRole: action.payload };
    case 'ADD_SKILL':
      return { ...state, skillList: [...state.skillList, action.payload] };
    case 'UPDATE_SKILL': {
      const updated = state.skillList.map(s =>
        s.name === action.payload.name ? { ...s, ...action.payload.updates } : s,
      );
      return { ...state, skillList: updated };
    }
    case 'SET_ROADMAP_STAGE':
      return { ...state, roadmapStage: action.payload };
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' };
    case 'TOGGLE_GALAXY':
      return { ...state, showGalaxy: !state.showGalaxy };
    default:
      return state;
  }
}

const AppStateContext = createContext<AppState | undefined>(undefined);
const AppDispatchContext = createContext<Dispatch<Action> | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  React.useEffect(() => {
    const saved = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (saved && saved !== state.theme) {
      dispatch({ type: 'TOGGLE_THEME' });
    }
  }, []);

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('theme', state.theme);
  }, [state.theme]);

  return (
    <AppStateContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>{children}</AppDispatchContext.Provider>
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppProvider');
  return ctx;
};

export const useAppDispatch = () => {
  const ctx = useContext(AppDispatchContext);
  if (!ctx) throw new Error('useAppDispatch must be used within AppProvider');
  return ctx;
};
