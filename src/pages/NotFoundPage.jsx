import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
    return (
        <main className="page-container" style={{ textAlign: 'center', padding: '50px' }}>
            <h2>404 - Сторінку не знайдено</h2>
            <p>Схоже, ви перейшли за неправильним посиланням.</p>
            <Link to="/">Повернутися на головну</Link>
        </main>
    );
};

export default NotFoundPage;