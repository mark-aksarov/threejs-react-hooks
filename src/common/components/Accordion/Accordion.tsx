import React, { ReactNode, useMemo, useState } from "react";
import { AccordionContext } from "@/common/context/AccordionContext";

interface AccordionProps {
  className: string,
  children: ReactNode
}

export default function Accordion({
  className,
  children
}: AccordionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  const contextValue = useMemo<AccordionContext>(
    () => ({
      expandedId,
      toggle
    }),
    [expandedId, toggle],
  );



  return (
    <AccordionContext.Provider value={contextValue}>
      <div className={className}>
        {children}
      </div>
    </AccordionContext.Provider>
  )
}