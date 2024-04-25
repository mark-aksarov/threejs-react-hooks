import { createContext } from "react";

export interface ToggleButtonGroupContext {
  selectedValue: string | string[] | undefined,
  toggle: (value: string) => void
}

export const ToggleButtonGroupContext = createContext<ToggleButtonGroupContext | null>(null);