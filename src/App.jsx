import React, { useState } from 'react';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import { menuData } from './data/data.js';
import './styles/App.css';

function App() {
    const [items, setItems] = useState(
        menuData.map(item => ({ ...item, isFavorite: false }))
    );
    const [activeCategory, setActiveCategory] = useState("Всі страви");

    const categories = ["Всі страви", "Сніданки", "Обіди", "Напої"];

    const toggleFavorite = (id) => {
        setItems(prevItems =>
            prevItems.map(item =>
                item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
            )
        );
    };

    const addItem = (newItem) => {
        setItems(prevItems => [...prevItems, newItem]);
    };

    const deleteItem = (id) => {
        const isConfirmed = window.confirm("Ви дійсно хочете видалити цю страву?");
        if (isConfirmed) {
            setItems(prevItems => prevItems.filter(item => item.id !== id));
        }
    };

    const filteredItems = activeCategory === "Всі страви"
        ? items
        : items.filter(item => item.category === activeCategory);

    const favoriteCount = items.filter(item => item.isFavorite).length;

    return (
        <div className="app-container">
            <Header
                title="MenuApp"
                favoriteCount={favoriteCount}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                categories={categories}
            />
            <Main
                items={filteredItems}
                onToggleFavorite={toggleFavorite}
                onAddItem={addItem}
                onDeleteItem={deleteItem} // Передаємо функцію вниз
                categories={categories}
            />
            <Footer />
        </div>
    );
}

export default App;