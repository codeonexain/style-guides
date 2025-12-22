import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ className, ...rest }: ButtonProps) {
  return (
    <button
      className={
        className ??
        'rb-btn'
      }
      {...rest}
    />
  );
}
