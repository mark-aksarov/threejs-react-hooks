import React, { ReactNode, createContext, useContext } from 'react';
import { SceneManager } from 'src/types';

export const SceneContext = createContext<SceneManager>(null);

interface SceneProviderProps {
  sceneManager: SceneManager,
  children: ReactNode
}

export const SceneProvider = ({ sceneManager, children }: SceneProviderProps) => {
  return (
    <SceneContext.Provider value={sceneManager}>
      {children}
    </SceneContext.Provider>
  )
}

export const useScene = () => {
  return useContext(SceneContext);
}