import React, { createContext, useContext } from 'react';
import PropTypes from 'prop-types';

export const CanvasContext = createContext(null);

export const CanvasProvider = ({ canvasRef, children }) => {
  return (
    <CanvasContext.Provider value={canvasRef.current}>
      {children}
    </CanvasContext.Provider>
  )
}

CanvasProvider.propTypes = {
  canvasRef: PropTypes.shape({ current: PropTypes.instanceOf(Element) }).isRequired,
  children: PropTypes.node.isRequired
}

export const useCanvas = () => {
  return useContext(CanvasContext);
}