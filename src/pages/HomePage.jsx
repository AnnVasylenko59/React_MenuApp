import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <main className="page-container" style={{ textAlign: 'center', padding: '50px' }}>
            <h2>Ласкаво просимо до нашого ресторану!</h2>
            <p>Тут ви знайдете найсмачніші страви для будь-якого настрою.</p>
            <br />
            <Link to="/menu" className="select-btn" style={{ textDecoration: 'none', padding: '10px 20px' }}>
                Перейти до меню
            </Link>
        </main>
    );
};

export default HomePage;