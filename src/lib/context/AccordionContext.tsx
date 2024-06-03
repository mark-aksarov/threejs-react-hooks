import { createContext, useContext } from 'react';

export interface AccordionContext {
  expandedId: string | null,
  toggle: (id: string) => void
}

export const AccordionContext = createContext<AccordionContext | null>(null);

export function useAccordion() {
  const object = useContext(AccordionContext);
  if (!object) { throw new Error("useAccordion must be used within a Provider") }
  return object;
}