import { createContext, useContext } from 'react';

export interface AccordionItemContext {
  id: string
}

export const AccordionItemContext = createContext<AccordionItemContext | null>(null);

export function useAccordionItem() {
  const object = useContext(AccordionItemContext);
  if (!object) { throw new Error("useAccordionItem must be used within a Provider") }
  return object;
}