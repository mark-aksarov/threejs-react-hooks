import Button from './Button';
import React, { ReactNode } from "react";
import { useAccordion } from "@/lib/context/AccordionContext";
import { useAccordionItem } from "@/lib/context/AccordionItemContext";

export default function AccordionHeader({
  children
}: {
  children: ReactNode
}) {
  const { toggle } = useAccordion();
  const { id } = useAccordionItem();

  return (
    <h2>
      <Button
        onClick={() => toggle(id)}
      >
        {children}
      </Button>
    </h2>
  )
}