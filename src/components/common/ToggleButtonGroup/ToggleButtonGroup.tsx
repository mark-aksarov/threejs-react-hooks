import styles from './ToggleButtonGroup.module.scss';
import React, { ReactNode, useCallback, useMemo, useState } from "react";
import { ToggleButtonGroupContext } from "@/lib/context/ToggleButtonGroupContext";

export default function ToggleButtonGroup({
  initialValue,
  children
}: {
  initialValue?: string,
  children: ReactNode
}) {
  const [selectedValue, setSelectedValue] = useState<string | undefined>(initialValue);

  const toggle = useCallback((value: string) => {
    setSelectedValue(value)
  }, []);

  const contextValue = useMemo<ToggleButtonGroupContext>(
    () => ({
      selectedValue,
      toggle
    }),
    [selectedValue, toggle],
  );

  return (
    <ToggleButtonGroupContext.Provider value={contextValue}>
      <div className={styles.toggleButtonGroup}>
        {children}
      </div>
    </ToggleButtonGroupContext.Provider>
  )
}