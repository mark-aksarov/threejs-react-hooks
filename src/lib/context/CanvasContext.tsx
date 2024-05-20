import { RefObject, createContext, useCallback, useContext } from 'react';

export const CanvasContext = createContext<RefObject<HTMLCanvasElement>>(null);

export const useGetCanvas = () => {
  const canvasRef = useContext(CanvasContext);
  return useCallback(() => canvasRef.current, [canvasRef])
}