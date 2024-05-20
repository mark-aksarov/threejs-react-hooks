import '@/styles/global.scss';
import AppMain from '../AppMain';
import styles from './App.module.scss';
import { ThreeProvider } from '@/lib/context/ThreeContext';
import React, { useRef } from 'react';
import { CanvasContext } from '@/lib/context/CanvasContext';
import { BoxParamsProvider } from '@/lib/context/BoxParamsContext';
import LandscapePhoneMessage from '@/components/LandscapePhoneMessage';

function App() {
  const canvasRef = useRef<HTMLCanvasElement>();

  return (
    <div className={styles.app}>
      <LandscapePhoneMessage />
      <canvas className={styles.canvas} ref={canvasRef} />

      <CanvasContext.Provider value={canvasRef}>
        <ThreeProvider>
          <BoxParamsProvider>
            <AppMain />
          </BoxParamsProvider>
        </ThreeProvider>
      </CanvasContext.Provider>
    </div>
  )
}

export default App;