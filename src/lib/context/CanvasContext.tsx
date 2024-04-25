import { createContext, useContext } from 'react';

export const CanvasContext = createContext<HTMLCanvasElement>(null);

export const useCanvas = () => {
  return useContext(CanvasContext);
}