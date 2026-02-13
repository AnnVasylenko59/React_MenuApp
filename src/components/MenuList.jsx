import React from 'react';
import MenuItem from './MenuItem';

const MenuList = ({ items, onToggleFavorite }) => {
    return (
        <section className="menu-grid">
            {items.map((item) => (
                <MenuItem
                    key={item.id}
                    {...item}
                    onToggleFavorite={onToggleFavorite}
                />
            ))}
        </section>
    );
};

export default MenuList;