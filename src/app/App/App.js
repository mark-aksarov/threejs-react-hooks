import React, { useEffect, useRef, useState } from 'react';
import SceneCanvas from '@/scene/components/SceneCanvas';
import createScene from '@/scene/utils/createScene';
import { CanvasProvider } from '@/scene/context/CanvasContext';
import { SceneProvider } from '@/scene/context/SceneContext';
import Scene from '@/scene/components/Scene';
import '@/common/styles/main.scss';
import styles from './App.module.scss';

function App() {
  const canvasRef = useRef();
  const [isRenderCanvas, setIsRenderCanvas] = useState(false);
  const [scene, setScene] = useState(null);

  useEffect(() => {
    setIsRenderCanvas(true);
    setScene(createScene(canvasRef.current));
  }, [])

  return (
    <main className={styles.main}>
      <SceneCanvas ref={canvasRef} />
      {
        isRenderCanvas
          ? <>
            <CanvasProvider canvasRef={canvasRef}>
              <SceneProvider scene={scene}>
                <Scene />
              </SceneProvider>
            </CanvasProvider>
          </>
          : <></>
      }
    </main>
  )
}

export default App;