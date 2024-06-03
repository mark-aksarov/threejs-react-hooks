import { useGetCanvas } from './CanvasContext';
import React, { ReactNode, createContext, useCallback, useContext, useRef, useState } from 'react';
import { ReinhardToneMapping, Color, PerspectiveCamera, WebGLRenderer, Scene, PCFSoftShadowMap } from 'three';

interface ThreeContextType {
  getCameraFov(): number,
  getCamera(): PerspectiveCamera,
  getScene(): Scene,
  getRenderer(): WebGLRenderer,
  isFirstRenderComplete: boolean,
  setIsFirstRenderComplete: React.Dispatch<React.SetStateAction<boolean>>
}

export const ThreeContext = createContext<ThreeContextType | null>(null);

export function ThreeProvider({
  children
}: {
  children: ReactNode
}) {
  const getCanvas = useGetCanvas();

  //the loading overlay is displayed on top of scene until all objects in scene have been drawn.
  const [isFirstRenderComplete, setIsFirstRenderComplete] = useState(false);

  const getCameraFov = useCallback(() => {
    const canvas = getCanvas();
    if (canvas === null) {
      throw new Error("DOM nodes have not yet been created, so canvasRef.current will be null");
    }

    let fieldOfView = 60;
    if (canvas.clientHeight > canvas.clientWidth) {
      fieldOfView = 80;
    }
    return fieldOfView;
  }, [getCanvas])

  //scene
  const sceneRef = useRef<Scene | null>(null);
  const getScene = useCallback(() => {
    if (sceneRef.current !== null) {
      return sceneRef.current;
    }
    const scene = new Scene();
    scene.background = new Color(0xff0000);
    sceneRef.current = scene;
    return scene;
  }, [])

  //camera
  const cameraRef = useRef<PerspectiveCamera | null>(null);
  const getCamera = useCallback(() => {
    if (cameraRef.current !== null) {
      return cameraRef.current;
    }
    const canvas = getCanvas();
    if (canvas === null) {
      throw new Error("DOM nodes have not yet been created, so canvasRef.current will be null");
    }

    const camera = new PerspectiveCamera(getCameraFov(), canvas.offsetWidth / canvas.offsetHeight, 0.1, 100);
    camera.position.x = 0;
    camera.position.y = 0;
    camera.position.z = 0;
    camera.lookAt(0, 0, 0);
    camera.layers.enable(1);
    cameraRef.current = camera;
    return camera;
  }, [getCanvas, getCameraFov])

  //renderer
  const rendererRef = useRef<WebGLRenderer | null>(null);
  const getRenderer = useCallback(() => {
    if (rendererRef.current !== null) {
      return rendererRef.current;
    }
    const canvas = getCanvas();
    if (canvas === null) {
      throw new Error("DOM nodes have not yet been created, so canvasRef.current will be null");
    }

    const renderer = new WebGLRenderer({ canvas, antialias: true });
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFSoftShadowMap;
    renderer.toneMapping = ReinhardToneMapping;
    renderer.toneMappingExposure = 1.5;
    renderer.setClearColor(0x101000);
    rendererRef.current = renderer;
    return renderer;
  }, [getCanvas])

  return (
    <ThreeContext.Provider value={{
      getCameraFov,
      getCamera,
      getScene,
      getRenderer,
      isFirstRenderComplete,
      setIsFirstRenderComplete
    }}>
      {children}
    </ThreeContext.Provider>
  )
}

export const useThree = () => {
  const object = useContext(ThreeContext);
  if (!object) {
    throw new Error("useThree must be used within a Provider");
  }
  return object;
}