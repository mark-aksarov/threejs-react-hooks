import React, { ReactNode, createContext, useContext } from 'react';
import { ThreeManager } from 'src/types';

export const ThreeContext = createContext<ThreeManager>(null);

interface ThreeProviderProps {
  threeManager: ThreeManager,
  children: ReactNode
}

export const ThreeProvider = ({ threeManager, children }: ThreeProviderProps) => {
  return (
    <ThreeContext.Provider value={threeManager}>
      {children}
    </ThreeContext.Provider>
  )
}

export const useThree = () => {
  return useContext(ThreeContext);
}