import Button from '../Button';
import classNames from 'classnames';
import styles from './ToggleButton.module.scss';
import React, { ReactNode, useContext } from 'react';
import { ToggleButtonGroupContext } from '@/lib/context/ToggleButtonGroupContext';

export type ToggleButtonProps = {
  value: string,
  onClick: (value: string) => void,
  className?: string,
  disabled?: boolean,
  children?: ReactNode
}

export default function ToggleButton({
  value,
  onClick,
  className,
  children
}: ToggleButtonProps) {
  const { selectedValue, toggle } = useContext(ToggleButtonGroupContext);

  const handleClick = () => {
    toggle(value);
    onClick(value);
  }

  const classes = classNames(className, styles.toggleButton, {
    "active": value === selectedValue
  })

  return (
    <Button
      onClick={handleClick}
      className={classes}
      variant='outlined'
      color='light'
    >
      {children}
    </Button>
  )
}