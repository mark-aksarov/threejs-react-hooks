import Button from '../Button';
import classNames from 'classnames';
import React, { ReactNode } from 'react';
import styles from './ToggleButton.module.scss';
import { useToggleButtonGroup } from '@/lib/context/ToggleButtonGroupContext';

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
  const { selectedValue, toggle } = useToggleButtonGroup();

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