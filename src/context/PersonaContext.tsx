'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type PersonaType = 'analyst' | 'field' | 'executive';

interface PersonaContextType {
  persona: PersonaType;
  setPersona: (persona: PersonaType) => void;
  isLiveIntelOpen: boolean;
  setIsLiveIntelOpen: (open: boolean) => void;
  focusNodeId: string | null;
  setFocusNodeId: (id: string | null) => void;
}

const PersonaContext = createContext<PersonaContextType>({
  persona: 'analyst',
  setPersona: () => {},
  isLiveIntelOpen: false,
  setIsLiveIntelOpen: () => {},
  focusNodeId: null,
  setFocusNodeId: () => {},
});

export function PersonaProvider({ children }: { children: ReactNode }) {
  const [persona, setPersona] = useState<PersonaType>('analyst');
  const [isLiveIntelOpen, setIsLiveIntelOpen] = useState<boolean>(false);
  const [focusNodeId, setFocusNodeId] = useState<string | null>(null);

  return (
    <PersonaContext.Provider
      value={{
        persona,
        setPersona,
        isLiveIntelOpen,
        setIsLiveIntelOpen,
        focusNodeId,
        setFocusNodeId,
      }}
    >
      {children}
    </PersonaContext.Provider>
  );
}

export function usePersona() {
  return useContext(PersonaContext);
}
