import { ButtonHTMLAttributes, CSSProperties } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline';
}

export function Button({ children, variant = 'default', className = '', style, ...props }: ButtonProps) {
  const baseStyles: CSSProperties = {
    padding: '10px 20px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: 500,
    cursor: 'pointer',
    border: 'none',
    transition: 'all 0.2s',
    outline: 'none',
  };

  const variantStyles: CSSProperties = variant === 'outline' 
    ? {
        backgroundColor: 'white',
        color: '#374151',
        border: '1px solid #d1d5db',
      }
    : {
        backgroundColor: '#6366f1',
        color: 'white',
      };

  return (
    <button
      {...props}
      className={className}
      style={{
        ...baseStyles,
        ...variantStyles,
        ...style
      }}
      onMouseEnter={(e) => {
        if (variant === 'outline') {
          e.currentTarget.style.backgroundColor = '#f3f4f6';
        } else {
          e.currentTarget.style.backgroundColor = '#4f46e5';
        }
      }}
      onMouseLeave={(e) => {
        if (variant === 'outline') {
          e.currentTarget.style.backgroundColor = 'white';
        } else {
          e.currentTarget.style.backgroundColor = '#6366f1';
        }
      }}
    >
      {children}
    </button>
  );
}
