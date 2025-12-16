import * as React from 'react';
import { capitalize } from '@practice/utils';

export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
}

export function Button({ children, variant = 'primary', onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '8px 16px',
        borderRadius: '4px',
        border: 'none',
        backgroundColor: variant === 'primary' ? '#0070f3' : '#eaeaea',
        color: variant === 'primary' ? 'white' : 'black',
        cursor: 'pointer',
      }}
    >
      {children}
    </button>
  );
}

export interface CardProps {
  title: string;
  children: React.ReactNode;
}

export function Card({ title, children }: CardProps) {
  return (
    <div
      style={{
        padding: '16px',
        borderRadius: '8px',
        border: '1px solid #eaeaea',
        marginBottom: '16px',
      }}
    >
      <h3 style={{ margin: '0 0 8px 0' }}>{capitalize(title)}</h3>
      {children}
    </div>
  );
}
