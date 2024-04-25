import { createContext } from 'react';

export interface AccordionContext {
  expandedId: string,
  toggle: (id: string) => void
}

export const AccordionContext = createContext<AccordionContext | null>(null);