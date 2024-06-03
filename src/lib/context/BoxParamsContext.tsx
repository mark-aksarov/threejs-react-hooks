import React, { ReactNode, createContext, useContext, useReducer } from 'react';

interface BoxParams {
  roughness: number,
  metalness: number,
  clearcoat: number,
  clearcoatRoughness: number,
  boxSize: number,
  atomSize: number,
  hillSize: number,
  hillHeight: number
}

const initialBoxParams = {
  roughness: 0.4,
  metalness: 1,
  clearcoat: 0.6,
  clearcoatRoughness: 0.2,
  boxSize: 12,
  atomSize: 0.2,
  hillSize: 4,
  hillHeight: 2
}

type Action =
  | { type: "changeRoughness"; value: BoxParams["roughness"] }
  | { type: "changeMetalness"; value: BoxParams["metalness"] }
  | { type: "changeClearcoat"; value: BoxParams["clearcoat"] }
  | { type: "changeClearcoatRoughness"; value: BoxParams["clearcoatRoughness"] }
  | { type: "changeBoxSize"; value: BoxParams["boxSize"] }
  | { type: "changeAtomSize"; value: BoxParams["atomSize"] }
  | { type: "changeHillSize"; value: BoxParams["hillSize"] }
  | { type: "changeHillHeight"; value: BoxParams["hillHeight"] }
  | { type: "reset" }

function boxParamsReducer(params: BoxParams, action: Action): BoxParams {
  switch (action.type) {
    case 'changeRoughness': {
      return {
        ...params,
        roughness: action.value
      }
    }
    case 'changeMetalness': {
      return {
        ...params,
        metalness: action.value
      }
    }
    case 'changeClearcoat': {
      return {
        ...params,
        clearcoat: action.value
      }
    }
    case 'changeClearcoatRoughness': {
      return {
        ...params,
        clearcoatRoughness: action.value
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
    case 'changeHillHeight': {
      return {
        ...params,
        hillHeight: action.value
      }
    }
    case 'reset': {
      return initialBoxParams;
    }
    default: {
      throw new Error("Unknown action");
    }
  }
}

export const BoxParamsContext = createContext<BoxParams | null>(null);
export const BoxParamsDispatchContext = createContext<React.Dispatch<Action> | null>(null);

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
  const object = useContext(BoxParamsContext);
  if (!object) { throw new Error("useBoxParams must be used within a Provider") }
  return object;
}

export function useBoxParamsDispatch() {
  const object = useContext(BoxParamsDispatchContext);
  if (!object) { throw new Error("useBoxParamsDispatch must be used within a Provider") }
  return object;
}