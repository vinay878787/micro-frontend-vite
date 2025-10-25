/// <reference types="vite/client" />

declare module 'shared/Button' {
  import { FC } from 'react';
  export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger';
    size?: 'small' | 'medium' | 'large';
    children: React.ReactNode;
  }
  const Button: FC<ButtonProps>;
  export default Button;
}

declare module 'shared/Card' {
  import { FC, ReactNode } from 'react';
  export interface CardProps {
    title?: string;
    children: ReactNode;
    footer?: ReactNode;
    className?: string;
    hoverable?: boolean;
  }
  const Card: FC<CardProps>;
  export default Card;
}

declare module 'shared/Input' {
  import { FC } from 'react';
  export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
  }
  const Input: FC<InputProps>;
  export default Input;
}

declare module 'shared/Header' {
  import { FC, ReactNode } from 'react';
  export interface HeaderProps {
    title: string;
    subtitle?: string;
    actions?: ReactNode;
  }
  const Header: FC<HeaderProps>;
  export default Header;
}

declare module 'remote/App' {
  import { FC } from 'react';
  const App: FC;
  export default App;
}
