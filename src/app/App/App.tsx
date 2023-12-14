import React, { useEffect, useRef, useState } from 'react';
import SceneCanvas from '@/scene/components/SceneCanvas';
import createSceneManager from '@/scene/utils/createSceneManager';
import { CanvasProvider } from '@/scene/context/CanvasContext';
import { SceneProvider } from '@/scene/context/SceneContext';
import Scene from '@/scene/components/Scene';
import '@/common/styles/main.scss';
import styles from './App.module.scss';
import { SceneManager } from 'src/types';

function App() {
  const canvasRef = useRef<HTMLCanvasElement>();
  const [sceneManager, setSceneManager] = useState<SceneManager | null>(null);

  // During the first render, the DOM nodes have not yet been created, so canvasRef.current will be null
  useEffect(() => {
    setSceneManager(createSceneManager(canvasRef.current));
  }, [])

  return (
    <main className={styles.main}>
      <SceneCanvas ref={canvasRef} />
      <CanvasProvider canvasRef={canvasRef}>
        {
          sceneManager &&
          <SceneProvider sceneManager={sceneManager}>
            <Scene />
          </SceneProvider>
        }
      </CanvasProvider>
    </main>
  )
}

export default App;