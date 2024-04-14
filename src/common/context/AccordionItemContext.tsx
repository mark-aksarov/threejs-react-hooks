import { createContext } from 'react';

export interface AccordionItemContext {
  id: string
}

export const AccordionItemContext = createContext<AccordionItemContext | null>(null);