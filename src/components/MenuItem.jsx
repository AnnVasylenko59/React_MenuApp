import React from 'react';
import { Link } from 'react-router-dom';
import { Card, Button } from './ui';

const MenuItem = ({ id, title, price, category, desc, img, isFavorite, onToggleFavorite, onDeleteItem }) => {
    return (
        <Card hoverable className={isFavorite ? 'favorite-card' : ''} style={{ position: 'relative', overflow: 'hidden', padding: 0 }}>
            <div className="card-image" style={{ marginBottom: 0 }}>
                <img src={img} alt={title} />
                <button
                    className={`favorite-btn ${isFavorite ? 'active' : ''}`}
                    onClick={() => onToggleFavorite(id)}
                    aria-label={isFavorite ? "Видалити з обраного" : "Додати в обране"}
                >
                    {isFavorite ? (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="heart-icon solid">
                            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.696 2.25 5.42 4.867 2.8 7.938 2.8c1.848 0 3.618.95 4.699 2.462C13.747 3.75 15.518 2.8 17.366 2.8c3.071 0 5.688 2.62 5.688 5.896 0 3.478-2.437 6.664-4.739 8.807a25.04 25.04 0 01-4.244 3.17 15.247 15.247 0 01-.405.23l-.022.013-.007.003z" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="heart-icon outline">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                        </svg>
                    )}
                </button>
            </div>

            <Card.Body style={{ padding: 'var(--space-4)' }}>
                <div className="card-header">
                    <span className="tag">{category}</span>
                    <span className="price">₴{price}</span>
                </div>
                <h2 className="item-title">{title}</h2>
                <p className="item-desc">{desc}</p>
            </Card.Body>

            <Card.Footer style={{ padding: '0 var(--space-4) var(--space-4) var(--space-4)', borderTop: 'none', marginTop: 'auto' }}>
                <Link to={`/dish/${id}`} style={{ textDecoration: 'none', flex: 2 }}>
                    <Button variant="primary" style={{ width: '100%' }}>Детальніше</Button>
                </Link>
                <Button variant="danger" onClick={() => onDeleteItem(id)} style={{ flex: 1 }}>
                    Видалити
                </Button>
            </Card.Footer>
        </Card>
    );
};

export default MenuItem;