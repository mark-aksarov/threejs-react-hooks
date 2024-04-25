import { ThreeManager } from '@/lib/types';
import { createContext, useContext } from 'react';

export const ThreeContext = createContext<ThreeManager>(null);

export const useThree = () => {
  return useContext(ThreeContext);
}