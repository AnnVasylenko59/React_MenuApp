import React, { useState } from 'react';
import MenuList from './MenuList';
import ItemForm from './ItemForm';
import ApiList from './ApiList';
import { Button } from './ui';

const Main = ({ items, onToggleFavorite, onAddItem, onDeleteItem, categories }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <main className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <h1 className="main-title" style={{ marginBottom: 0 }}>Меню нашого закладу</h1>

                <Button variant="primary" size="md" onClick={() => setIsModalOpen(true)}>
                    + Додати страву
                </Button>
            </div>

            {isModalOpen && (
                <ItemForm
                    onAddItem={onAddItem}
                    categories={categories}
                    onClose={() => setIsModalOpen(false)}
                />
            )}

            {items.length > 0 ? (
                <MenuList items={items} onToggleFavorite={onToggleFavorite} onDeleteItem={onDeleteItem} />
            ) : (
                <div className="empty-state">
                    <p>На жаль, у цій категорії поки що немає доступних страв.</p>
                </div>
            )}

            <ApiList />
        </main>
    );
};

export default Main;