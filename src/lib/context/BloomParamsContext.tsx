import React, { ReactNode, createContext, useContext, useReducer } from 'react';

interface BloomParams {
  strength: number,
  threshold: number,
  radius: number,
}

export const initialBloomParams = {
  strength: 0.25,
  threshold: 1,
  radius: 1,
}

type Action =
  | { type: "changeStrength"; value: BloomParams["strength"] }
  | { type: "changeThreshold"; value: BloomParams["threshold"] }
  | { type: "changeRadius"; value: BloomParams["radius"] }
  | { type: "reset" }

function bloomParamsReducer(params: BloomParams, action: Action): BloomParams {
  switch (action.type) {
    case 'changeStrength': {
      return {
        ...params,
        strength: action.value
      }
    }
    case 'changeThreshold': {
      return {
        ...params,
        threshold: action.value
      }
    }
    case 'changeRadius': {
      return {
        ...params,
        radius: action.value
      }
    }
    case 'reset': {
      return initialBloomParams;
    }
    default: {
      throw new Error("Unknown action");
    }
  }
}

export const BloomParamsContext = createContext<BloomParams | null>(null);
export const BloomParamsDispatchContext = createContext<React.Dispatch<Action> | null>(null);

export function BloomParamsProvider({
  children
}: {
  children: ReactNode
}) {
  const [bloomParams, dispatch] = useReducer(
    bloomParamsReducer,
    initialBloomParams
  );

  return (
    <BloomParamsContext.Provider value={bloomParams}>
      <BloomParamsDispatchContext.Provider value={dispatch}>
        {children}
      </BloomParamsDispatchContext.Provider>
    </BloomParamsContext.Provider>
  );
}

export function useBloomParams() {
  const object = useContext(BloomParamsContext);
  if (!object) { throw new Error("useBloomParams must be used within a Provider") }
  return object;
}

export function useBloomParamsDispatch() {
  const object = useContext(BloomParamsDispatchContext);
  if (!object) { throw new Error("useBloomParamsDispatch must be used within a Provider") }
  return object;
}