import React, { createContext, useContext } from 'react';
import PropTypes from 'prop-types';

export const SceneContext = createContext(null);

export const SceneProvider = ({ scene, children }) => {
  return (
    <SceneContext.Provider value={scene}>
      {children}
    </SceneContext.Provider>
  )
}

SceneProvider.propTypes = {
  scene: PropTypes.object.isRequired,
  children: PropTypes.node.isRequired
}

export const useScene = () => {
  return useContext(SceneContext);
}