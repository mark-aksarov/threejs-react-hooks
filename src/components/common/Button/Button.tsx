import classNames from "classnames";
import styles from './Button.module.scss';
import React, { MouseEventHandler, ReactNode } from "react";

interface ButtonProps {
  className?: string,
  variant?: "text" | "contained" | "outlined",
  color?: "primary" | "light",
  onClick?: MouseEventHandler<HTMLButtonElement>,
  tag?: any,
  href?: string,
  children: ReactNode;
}

export default function Button({
  className,
  variant = "contained",
  color = "primary",
  onClick,
  tag = "button",
  href,
  children
}: ButtonProps) {
  const classes = classNames(
    styles.button,
    className,
    {
      [styles.buttonLight]: color === "light",
      [styles.buttonPrimary]: color === "primary",
      [styles.buttonText]: variant === "text",
      [styles.buttonOutlined]: variant === "outlined",
      [styles.buttonContained]: variant === "contained",
    },
  );
  const Component = tag as React.ElementType;

  return (
    <Component
      href={href}
      onClick={onClick}
      className={classes}
    >
      {children}
    </Component>
  )
}