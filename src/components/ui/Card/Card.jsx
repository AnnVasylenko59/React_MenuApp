import React from 'react';
import clsx from 'clsx';
import styles from './Card.module.css';

function Card({ children, hoverable, className, ...rest }) {
    return (
        <div className={clsx(styles.card, { [styles.hoverable]: hoverable }, className)} {...rest}>
            {children}
        </div>
    );
}

Card.Body = function CardBody({ children, className, ...rest }) {
    return <div className={clsx(styles.body, className)} {...rest}>{children}</div>;
};

Card.Footer = function CardFooter({ children, className, ...rest }) {
    return <div className={clsx(styles.footer, className)} {...rest}>{children}</div>;
};

export default Card;