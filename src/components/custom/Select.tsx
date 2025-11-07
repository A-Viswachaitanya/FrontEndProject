import { ReactNode, useState, createContext, useContext } from 'react';

interface SelectContextType {
  value: string;
  onValueChange: (value: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const SelectContext = createContext<SelectContextType | null>(null);

interface SelectProps {
  value: string;
  onValueChange: (value: string) => void;
  children: ReactNode;
}

interface SelectTriggerProps {
  children: ReactNode;
}

interface SelectContentProps {
  children: ReactNode;
}

interface SelectItemProps {
  value: string;
  children: ReactNode;
}

interface SelectValueProps {
  placeholder?: string;
}

export function Select({ value, onValueChange, children }: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <SelectContext.Provider value={{ value, onValueChange, isOpen, setIsOpen }}>
      <div style={{ position: 'relative' }}>
        {children}
      </div>
    </SelectContext.Provider>
  );
}

export function SelectTrigger({ children }: SelectTriggerProps) {
  const context = useContext(SelectContext);
  if (!context) return null;

  return (
    <button
      type="button"
      onClick={() => context.setIsOpen(!context.isOpen)}
      style={{
        width: '100%',
        padding: '10px 12px',
        borderRadius: '8px',
        border: '1px solid #d1d5db',
        fontSize: '14px',
        outline: 'none',
        backgroundColor: 'white',
        textAlign: 'left',
        cursor: 'pointer',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      {children}
      <span style={{ marginLeft: '8px', fontSize: '12px' }}>▼</span>
    </button>
  );
}

export function SelectValue({ placeholder }: SelectValueProps) {
  const context = useContext(SelectContext);
  if (!context) return null;

  // Display the value or placeholder
  const displayValue = context.value || placeholder;
  
  return <span style={{ color: context.value ? '#000' : '#9ca3af' }}>{displayValue}</span>;
}

export function SelectContent({ children }: SelectContentProps) {
  const context = useContext(SelectContext);
  if (!context || !context.isOpen) return null;

  return (
    <>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 40,
        }}
        onClick={() => context.setIsOpen(false)}
      />
      <div
        style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          marginTop: '4px',
          backgroundColor: 'white',
          borderRadius: '8px',
          border: '1px solid #d1d5db',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          zIndex: 50,
          maxHeight: '200px',
          overflowY: 'auto',
        }}
      >
        {children}
      </div>
    </>
  );
}

export function SelectItem({ value, children }: SelectItemProps) {
  const context = useContext(SelectContext);
  if (!context) return null;

  return (
    <div
      onClick={() => {
        context.onValueChange(value);
        context.setIsOpen(false);
      }}
      style={{
        padding: '10px 12px',
        cursor: 'pointer',
        fontSize: '14px',
        backgroundColor: context.value === value ? '#f3f4f6' : 'white',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = '#f3f4f6';
      }}
      onMouseLeave={(e) => {
        if (context.value !== value) {
          e.currentTarget.style.backgroundColor = 'white';
        }
      }}
    >
      {children}
    </div>
  );
}
