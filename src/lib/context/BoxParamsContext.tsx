import React, { ReactNode, createContext, useContext, useReducer } from 'react';

interface BoxParams {
  roughness: number,
  opacity: number,
  boxSize: number,
  atomSize: number,
  hillSize: number
}

const initialBoxParams = {
  roughness: 0.4,
  opacity: 1,
  boxSize: 10,
  atomSize: 0.1,
  hillSize: 2,
}

type Action =
  | { type: "changeRoughness"; value: BoxParams["roughness"] }
  | { type: "changeOpacity"; value: BoxParams["opacity"] }
  | { type: "changeBoxSize"; value: BoxParams["boxSize"] }
  | { type: "changeAtomSize"; value: BoxParams["atomSize"] }
  | { type: "changeHillSize"; value: BoxParams["hillSize"] }

function boxParamsReducer(params: BoxParams, action: Action): BoxParams {
  switch (action.type) {
    case 'changeRoughness': {
      return {
        ...params,
        roughness: action.value
      }
    }
    case 'changeOpacity': {
      return {
        ...params,
        opacity: action.value
      }
    }
    case 'changeBoxSize': {
      return {
        ...params,
        boxSize: action.value
      }
    }
    case 'changeAtomSize': {
      return {
        ...params,
        atomSize: action.value
      }
    }
    case 'changeHillSize': {
      return {
        ...params,
        hillSize: action.value
      }
    }
    default: {
      throw new Error("Unknown action");
    }
  }
}

export const BoxParamsContext = createContext<BoxParams>(null);
export const BoxParamsDispatchContext = createContext(null);

export function BoxParamsProvider({
  children
}: {
  children: ReactNode
}) {
  const [boxParams, dispatch] = useReducer(
    boxParamsReducer,
    initialBoxParams
  );

  return (
    <BoxParamsContext.Provider value={boxParams}>
      <BoxParamsDispatchContext.Provider value={dispatch}>
        {children}
      </BoxParamsDispatchContext.Provider>
    </BoxParamsContext.Provider>
  );
}

export function useBoxParams() {
  return useContext(BoxParamsContext);
}

export function useBoxParamsDispatch() {
  return useContext(BoxParamsDispatchContext);
}