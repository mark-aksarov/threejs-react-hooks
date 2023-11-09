import React from 'react';
import useResizeWindow from '../hooks/useResizeWindow';
import useBox from '../hooks/useBox';
import usePointLight from '../hooks/usePointLight';
import useAmbientLight from '../hooks/useAmbientLight';

const Scene = () => {
  useBox();
  usePointLight();
  useAmbientLight();
  useResizeWindow();

  return (
    <></>
  )
}

export default Scene;