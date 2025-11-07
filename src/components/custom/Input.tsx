import { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export function Input({ className = '', style, ...props }: InputProps) {
  return (
    <input
      {...props}
      className={className}
      style={{
        width: '100%',
        padding: '10px 12px',
        borderRadius: '8px',
        border: '1px solid #d1d5db',
        fontSize: '14px',
        outline: 'none',
        transition: 'border-color 0.2s',
        backgroundColor: 'white',
        ...style
      }}
      onFocus={(e) => {
        e.target.style.borderColor = '#6366f1';
        props.onFocus?.(e);
      }}
      onBlur={(e) => {
        e.target.style.borderColor = '#d1d5db';
        props.onBlur?.(e);
      }}
    />
  );
}
