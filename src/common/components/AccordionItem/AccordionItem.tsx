import React, { ReactNode, useMemo } from "react";
import { AccordionItemContext } from "@/common/context/AccordionItemContext";

interface AccordionItemProps {
  id: string,
  children: ReactNode
}

export default function AccordionItem({ id, children }: AccordionItemProps) {
  const contextValue = useMemo<AccordionItemContext>(
    () => ({
      id
    }),
    [id],
  );

  return (
    <AccordionItemContext.Provider value={contextValue}>
      <div>
        {children}
      </div>
    </AccordionItemContext.Provider>
  )
}