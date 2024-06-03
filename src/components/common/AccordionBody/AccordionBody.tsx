import classNames from "classnames";
import styles from './AccordionBody.module.scss';
import { useAccordion } from "@/lib/context/AccordionContext";
import { useAccordionItem } from "@/lib/context/AccordionItemContext";
import React, { ReactNode, useEffect, useRef, useState } from "react";

export default function AccordionBody({
  children
}: {
  children: ReactNode
}) {
  const { expandedId } = useAccordion();
  const { id } = useAccordionItem();
  const [height, setHeight] = useState<number | string>(0);
  const ref = useRef<HTMLDivElement>(null);
  const expanded = expandedId === id;

  useEffect(() => {
    if (ref.current) {
      setHeight(ref.current.offsetHeight);
    }
  }, [expandedId, id, children])

  const classes = classNames(
    styles.accordionBody,
    {
      [styles.collapsed]: !expanded
    }
  )

  return (
    <div
      className={classes}
      style={{
        height: expanded ? height : 0
      }}
    >
      <div
        ref={ref}
        className={styles.inner}
      >
        {children}
      </div>
    </div>
  )
}