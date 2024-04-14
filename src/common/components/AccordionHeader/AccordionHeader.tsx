import styles from './AccordionHeader.module.scss';
import React, { ReactNode, useContext } from "react";
import { AccordionContext } from "@/common/context/AccordionContext";
import { AccordionItemContext } from "@/common/context/AccordionItemContext";

export default function AccordionHeader({
  children
}: {
  children: ReactNode
}) {
  const { toggle } = useContext(AccordionContext);
  const { id } = useContext(AccordionItemContext);

  return (
    <h2 className={styles.header}>
      <button
        className={styles.button}
        onClick={() => toggle(id)}
      >
        {children}
      </button>
    </h2>
  )
}