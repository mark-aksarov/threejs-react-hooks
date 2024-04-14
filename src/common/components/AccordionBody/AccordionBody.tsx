import classNames from "classnames";
import styles from './AccordionBody.module.scss';
import React, { ReactNode, useContext } from "react";
import { AccordionContext } from "@/common/context/AccordionContext";
import { AccordionItemContext } from "@/common/context/AccordionItemContext";

export default function AccordionBody({
  children
}: {
  children: ReactNode
}) {
  const { expandedId } = useContext(AccordionContext);
  const { id } = useContext(AccordionItemContext);

  const classes = classNames({
    [styles.collapsed]: id !== expandedId
  })

  return (
    <div className={classes}>
      {children}
    </div>
  )
}