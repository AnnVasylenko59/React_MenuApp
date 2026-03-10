import React from 'react';
import MenuItem from './MenuItem';

const MenuList = ({ items, onToggleFavorite, onDeleteItem }) => {
    return (
        <section className="menu-grid">
            {items.map((item) => (
                <MenuItem
                    key={item.id}
                    {...item}
                    onToggleFavorite={onToggleFavorite}
                    onDeleteItem={onDeleteItem}
                />
            ))}
        </section>
    );
};

export default MenuList;