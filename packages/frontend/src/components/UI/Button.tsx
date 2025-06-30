// components/Button.tsx
import React from 'react';
import classNames from 'classnames';

type ButtonProps = {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
};

const Button = ({ children, className, onClick, type = 'button' }: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={classNames(
        'bg-primary text-white px-6 py-3 rounded-xl shadow-card hover:bg-green-700 transition font-semibold',
        className
      )}
    >
      {children}
    </button>
  );
};

export default Button;
