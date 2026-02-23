import React from 'react';
import MenuList from './MenuList';

const Main = ({ items, onToggleFavorite }) => {
    return (
        <main className="container">
            <h1 className="main-title">Меню нашого закладу</h1>

            {items.length > 0 ? (
                <MenuList items={items} onToggleFavorite={onToggleFavorite} />
            ) : (
                <div className="empty-state">
                    <p>На жаль, у цій категорії поки що немає доступних страв.</p>
                </div>
            )}
        </main>
    );
};

export default Main;