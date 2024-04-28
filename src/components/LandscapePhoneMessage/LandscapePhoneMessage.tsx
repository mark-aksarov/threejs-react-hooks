import React from 'react';
import styles from './LandscapePhoneMessage.module.scss';

export default function LandscapePhoneMessage() {
  return (
    <div className={styles.message}>
      Landscape mode is not supported on phones with a viewport height of less than 500 pixels.
    </div>
  )
}