import React from "react";
import styles from './InputRange.module.scss';

export default function InputRange() {
  return (
    <div className={styles.inputRange}>
      <input
        type='range'
      />

      <span className={styles.value}>
        {0.5}
      </span>
    </div>
  )
}