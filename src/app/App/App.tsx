import '@/styles/global.scss';
import styles from './App.module.scss';
import AppMain from '../AppMain/AppMain';
import { ThreeManager } from 'src/lib/types';
import { ThreeContext } from '@/lib/context/ThreeContext';
import React, { useEffect, useRef, useState } from 'react';
import { CanvasContext } from '@/lib/context/CanvasContext';
import LoadingOverlay from '@/components/common/LoadingOverlay';
import createThreeManager from '@/lib/utils/createThreeManager';
import { BoxParamsProvider } from '@/lib/context/BoxParamsContext';
import LandscapePhoneMessage from '@/components/common/LandscapePhoneMessage';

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
    <>
      <LandscapePhoneMessage />
      <main className={styles.main}>
        <canvas className={styles.canvas} ref={canvasRef} />

        {
          !isFirstThreeRenderComplete && <LoadingOverlay />
        }

        <CanvasContext.Provider value={canvasRef.current}>
          {
            threeManager &&
            <ThreeContext.Provider value={threeManager}>
              <BoxParamsProvider>
                <AppMain />
              </BoxParamsProvider>
            </ThreeContext.Provider>
          }
        </CanvasContext.Provider>
      </main>
    </>
  )
}

export default App;