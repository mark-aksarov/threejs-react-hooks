import Button from '../Button';
import styles from './AccordionHeader.module.scss';
import React, { ReactNode, useContext } from "react";
import { AccordionContext } from "@/lib/context/AccordionContext";
import { AccordionItemContext } from "@/lib/context/AccordionItemContext";

export default function AccordionHeader({
  children
}: {
  children: ReactNode
}) {
  const { toggle } = useContext(AccordionContext);
  const { id } = useContext(AccordionItemContext);

  return (
    <h2 className={styles.header}>
      <Button
        onClick={() => toggle(id)}
      >
        {children}
      </Button>
    </h2>
  )
}