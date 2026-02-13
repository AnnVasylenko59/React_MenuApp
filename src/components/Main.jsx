import React from 'react';
import MenuList from './MenuList';

const Main = ({ items, onToggleFavorite }) => {
    return (
        <main className="container">
            <h1 className="main-title">Меню нашого закладу</h1>
            <MenuList items={items} onToggleFavorite={onToggleFavorite} />
        </main>
    );
};

export default Main;