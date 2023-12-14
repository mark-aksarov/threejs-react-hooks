import React, { ReactNode, RefObject, createContext, useContext } from 'react';

export const CanvasContext = createContext<HTMLCanvasElement>(null);

interface CanvasProviderProps {
  canvasRef: RefObject<HTMLCanvasElement>,
  children: ReactNode
}

export const CanvasProvider = ({ canvasRef, children }: CanvasProviderProps) => {
  return (
    <CanvasContext.Provider value={canvasRef.current}>
      {children}
    </CanvasContext.Provider>
  )
}

export const useCanvas = () => {
  return useContext(CanvasContext);
}