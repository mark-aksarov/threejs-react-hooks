import '@/common/styles/global.scss';
import styles from './App.module.scss';
import { ThreeManager } from 'src/types';
import Scene from '@/three/components/Scene';
import React, { useEffect, useRef, useState } from 'react';
import { ThreeProvider } from '@/three/context/ThreeContext';
import { CanvasProvider } from '@/three/context/CanvasContext';
import LoadingOverlay from '@/common/components/LoadingOverlay';
import createThreeManager from '@/three/utils/createThreeManager';

function App() {
  const canvasRef = useRef<HTMLCanvasElement>();

  //scene is rendered after threeManager is loaded
  const [threeManager, setThreeManager] = useState<ThreeManager | null>(null);

  //the loading overlay is displayed on top of scene until all objects in scene have been drawn.
  const [isFirstThreeRenderComplete, setIsFirstThreeRenderComplete] = useState(false);

  //canvasRef will hold the DOM element after first render, so we can pass it to createThreeManager factory
  useEffect(() => {
    const threeManager = createThreeManager(
      canvasRef.current,
      () => setIsFirstThreeRenderComplete(true)
    );

    setThreeManager(threeManager);
  }, []);

  return (
    <main className={styles.main}>
      <canvas className={styles.canvas} ref={canvasRef} />

      {
        !isFirstThreeRenderComplete && <LoadingOverlay />
      }

      <CanvasProvider canvasRef={canvasRef}>
        {
          threeManager &&
          <ThreeProvider threeManager={threeManager}>
            <Scene />
          </ThreeProvider>
        }
      </CanvasProvider>
    </main>
  )
}

export default App;