import React, { forwardRef } from "react";
import styles from './SceneCanvas.modules.scss';

const SceneCanvas = forwardRef((props, ref) => {
  return (
    <canvas className={styles.sceneCanvas} ref={ref} />
  )
})

SceneCanvas.displayName = "SceneCanvas";

export default SceneCanvas;