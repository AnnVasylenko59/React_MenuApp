import React from 'react';
import clsx from 'clsx';
import styles from './Input.module.css';

export default function Input({ label, disabled, className, ...rest }) {
    return (
        <div className={clsx(styles.wrapper, className)}>
            {label && <label className={styles.label}>{label}</label>}
            <input
                className={clsx(styles.input, { [styles.disabled]: disabled })}
                disabled={disabled}
                {...rest}
            />
        </div>
    );
}