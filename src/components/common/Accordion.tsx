import { AccordionContext } from "@/lib/context/AccordionContext";
import React, { ReactNode, useCallback, useMemo, useState } from "react";

interface AccordionProps {
  className?: string,
  children: ReactNode
}

export default function Accordion({
  className,
  children
}: AccordionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = useCallback((id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  }, [expandedId]);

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