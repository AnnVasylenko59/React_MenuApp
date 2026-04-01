import React from 'react';
import clsx from 'clsx';
import styles from './Button.module.css';

export default function Button({ children, variant = 'primary', size = 'md', disabled, className, ...rest }) {
    return (
        <button
            className={clsx(
                styles.button,
                styles[variant],
                styles[size],
                { [styles.disabled]: disabled },
                className
            )}
            disabled={disabled}
            {...rest}
        >
            {children}
        </button>
    );
}