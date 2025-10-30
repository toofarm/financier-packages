import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    padding?: 'sm' | 'md' | 'lg';
    shadow?: 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
    children,
    padding = 'md',
    shadow = 'sm',
    className = '',
    ...props
}) => {
    const paddingStyles = {
        sm: 'p-3',
        md: 'p-4',
        lg: 'p-6',
    };

    const shadowStyles = {
        sm: 'shadow-sm',
        md: 'shadow-md',
        lg: 'shadow-lg',
    };

    const baseStyles = 'bg-white rounded-lg border border-secondary-200';
    const combinedClassName = `${baseStyles} ${paddingStyles[padding]} ${shadowStyles[shadow]} ${className}`;

    return (
        <div className={combinedClassName} {...props}>
            {children}
        </div>
    );
};

export default Card;
