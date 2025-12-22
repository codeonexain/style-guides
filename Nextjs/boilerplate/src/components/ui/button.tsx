import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button(props: ButtonProps) {
  const { className = '', ...rest } = props;

  return (
    <button
      className={`rounded bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 ${className}`}
      {...rest}
    />
  );
}
