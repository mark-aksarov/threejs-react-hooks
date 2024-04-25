import styles from './AccordionItem.module.scss';
import React, { ReactNode, useMemo } from "react";
import { AccordionItemContext } from "@/lib/context/AccordionItemContext";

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
      <div className={styles.accordionItem}>
        {children}
      </div>
    </AccordionItemContext.Provider>
  )
}