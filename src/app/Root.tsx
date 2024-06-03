import App from './App';
import '@/styles/global.scss';
import React, { useRef } from 'react';
import { ThreeProvider } from '@/lib/context/ThreeContext';
import { CanvasContext } from '@/lib/context/CanvasContext';
import { BoxParamsProvider } from '@/lib/context/BoxParamsContext';
import { BloomParamsProvider } from '@/lib/context/BloomParamsContext';
import { PostprocessingProvider } from '@/lib/context/PostprocessingContext';

function Root() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  return (
    <CanvasContext.Provider value={canvasRef}>
      <ThreeProvider>
        <BloomParamsProvider>
          <PostprocessingProvider>
            <BoxParamsProvider>
              <App canvasRef={canvasRef} />
            </BoxParamsProvider>
          </PostprocessingProvider>
        </BloomParamsProvider>
      </ThreeProvider>
    </CanvasContext.Provider>
  )
}

export default Root;