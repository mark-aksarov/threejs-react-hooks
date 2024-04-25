import React from 'react';
import styles from './FilledRect.module.scss';

const FilledRect = ({
  backgroundColor,
  opacity = 1
}: {
  backgroundColor: string,
  opacity?: number
}) => {
  return (
    <div
      className={styles.filledRect}
      style={{
        backgroundColor,
        opacity
      }}
    />
  )
}

export default FilledRect;