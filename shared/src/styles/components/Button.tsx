import React from 'react';
import { Theme } from '../themes';
import { commonStyles } from '../utilities';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    children,
    className = '',
    ...props
}) => {
    const baseStyles = 'font-medium rounded-md transition-colors focus:outline-none'
        + 'focus:ring-2 focus:ring-offset-2 hover:cursor-pointer';

    const variantStyles = {
        primary: 'bg-primary-500 text-white hover:bg-primary-600 hover:pointer focus:ring-primary-500',
        secondary: 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200 hover:pointer focus:ring-secondary-500',
        outline: 'border border-secondary-300 text-secondary-700 hover:bg-secondary-50' +
            ' hover:pointer' +
            'focus:ring-secondary-500',
    };

    const sizeStyles = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-4 py-2 text-base',
        lg: 'px-6 py-3 text-lg',
    };

    const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

    return (
        <button className={`${combinedClassName} hover:cursor-pointer`} {...props}>
            {children}
        </button>
    );
};

export default Button;
