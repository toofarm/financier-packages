import React, { FC, useState } from 'react';

type PasswordInputProps = {
    label?: string;
    error?: string;
    helperText?: string;
    name?: string;
    className?: string;
    toggleable?: boolean;
    placeholder?: string;
}

const PasswordInput: FC<PasswordInputProps> = ({
    label,
    error,
    helperText,
    name,
    className = '',
    toggleable = true,
    placeholder = '',
    ...props
}) => {
    const [visible, setVisible] = useState(false);

    const doSetVisible = (visible: boolean) => {
        if (toggleable) {
            setVisible(visible);
        }
    };

    const containerStyles = [
        'flex justify-between items-center w-full px-3 py-2 border rounded-md shadow-sm gap-2',
        'focus-within:outline-none focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-primary-500',
        error ? 'border-error-500 focus-within:ring-error-500 focus-within:border-error-500' : 'border-gray-300',
        className
    ].filter(Boolean).join(' ');

    const inputStyles = 'text-gray-700 w-full placeholder-gray-400 focus:outline-none';

    return <div className='w-full'>
        {label && (
            <label className="block text-sm font-medium text-secondary-700 mb-1">
                {label}
            </label>
        )}
        <div className={containerStyles}>
            <input
                type={visible ? 'text' : 'password'}
                id={name}
                name={name}
                placeholder={placeholder}
                className={inputStyles}
                {...props} />
            {toggleable && (
                <button
                    type="button"
                    onClick={() => doSetVisible(!visible)}
                    className={`text-secondary-500 hover:text-secondary-700 
                    ${visible ? 'text-secondary-500' : 'text-secondary-700'}`}
                >
                    {visible ? 'Hide' : 'Show'}
                </button>
            )}
        </div>
        {error && (
            <p className="mt-1 text-sm text-red-600">{error}</p>
        )}
        {helperText && !error && (
            <p className="mt-1 text-sm text-secondary-500">{helperText}</p>
        )}
    </div>;
};

export default PasswordInput;