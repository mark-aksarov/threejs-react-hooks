import { createContext, useContext } from "react";

export interface ToggleButtonGroupContext {
  selectedValue: string | string[] | undefined,
  toggle: (value: string) => void
}

export const ToggleButtonGroupContext = createContext<ToggleButtonGroupContext | null>(null);

export function useToggleButtonGroup() {
  const object = useContext(ToggleButtonGroupContext);
  if (!object) { throw new Error("useToggleButtonGroup must be used within a Provider") }
  return object;
}