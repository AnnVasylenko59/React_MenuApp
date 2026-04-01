import React from 'react';
import { useParams, Link } from 'react-router-dom';

const DishDetailsPage = ({ items }) => {
    const { id } = useParams();

    const dish = items.find(item => String(item.id) === id);

    if (!dish) {
        return (
            <main className="page-container" style={{ textAlign: 'center', padding: '50px' }}>
                <h2>Страву не знайдено</h2>
                <Link to="/menu">Повернутися до меню</Link>
            </main>
        );
    }

    return (
        <main className="page-container" style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
            <Link to="/menu" style={{ textDecoration: 'none', color: '#ff4757', marginBottom: '20px', display: 'block' }}>
                ← Назад до меню
            </Link>
            <div className="menu-card" style={{ width: '100%' }}>
                <img src={dish.img} alt={dish.title} style={{ width: '100%', borderRadius: '10px' }} />
                <div style={{ marginTop: '15px' }}>
                    <span className="tag">{dish.category}</span>
                    <span className="price" style={{ float: 'right', fontWeight: 'bold' }}>₴{dish.price}</span>
                </div>
                <h2>{dish.title}</h2>
                <p>{dish.desc}</p>
            </div>
        </main>
    );
};

export default DishDetailsPage;