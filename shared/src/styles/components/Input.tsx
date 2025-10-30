import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
}

export const Input: React.FC<InputProps> = ({
    label,
    error,
    helperText,
    className = '',
    ...props
}) => {
    const inputStyles = `
    w-full px-3 py-2 border rounded-md shadow-sm
    focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
    ${error ? 'border-error-500 focus:ring-error-500 focus:border-error-500' : 'border-secondary-300'}
    ${className}
  `;

    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-secondary-700 mb-1">
                    {label}
                </label>
            )}
            <input className={inputStyles} {...props} />
            {error && (
                <p className="mt-1 text-sm text-error-600">{error}</p>
            )}
            {helperText && !error && (
                <p className="mt-1 text-sm text-secondary-500">{helperText}</p>
            )}
        </div>
    );
};

export default Input;
