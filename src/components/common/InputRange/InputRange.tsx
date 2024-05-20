import styles from './InputRange.module.scss';
import React, { ChangeEventHandler } from "react";

interface InputRangeProps {
  id: string,
  min: number,
  max: number,
  step: number,
  value: number,
  onChanging: ChangeEventHandler<HTMLInputElement>,
  onChanged?: () => void
}

export default function InputRange({
  id,
  min,
  max,
  step,
  value,
  onChanging,
  onChanged
}: InputRangeProps) {
  return (
    <div className={styles.inputRange}>
      <input
        id={id}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={onChanging}
        onTouchEnd={onChanged}
        onMouseOut={onChanged}
        type='range'
      />

      <span className={styles.value}>
        {value.toFixed(2)}
      </span>
    </div>
  )
}