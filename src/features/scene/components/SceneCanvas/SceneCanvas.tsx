import React, { forwardRef } from "react";
import styles from './SceneCanvas.modules.scss';

type SceneCanvasProps = {};

const SceneCanvas = forwardRef<HTMLCanvasElement, SceneCanvasProps>((props, ref) => {
  return (
    <canvas className={styles.sceneCanvas} ref={ref} />
  )
})

SceneCanvas.displayName = "SceneCanvas";

export default SceneCanvas;