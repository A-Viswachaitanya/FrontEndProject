import { LabelHTMLAttributes } from 'react';

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  className?: string;
}

export function Label({ children, className = '', style, ...props }: LabelProps) {
  return (
    <label
      {...props}
      className={className}
      style={{
        display: 'block',
        fontSize: '14px',
        fontWeight: 500,
        marginBottom: '6px',
        color: '#374151',
        ...style
      }}
    >
      {children}
    </label>
  );
}
