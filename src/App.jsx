import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import DishDetailsPage from './pages/DishDetailsPage';
import NotFoundPage from './pages/NotFoundPage';
import { menuData } from './data/data.js';
import './styles/App.css';

function App() {
    const [items, setItems] = useState([]);
    const [activeCategory, setActiveCategory] = useState("Всі страви");
    const [isLoaded, setIsLoaded] = useState(false);

    const categories = ["Всі страви", "Сніданки", "Обіди", "Напої"];

    useEffect(() => {
        const storedData = localStorage.getItem('menu-data');
        if (storedData) {
            setItems(JSON.parse(storedData));
        } else {
            setItems(menuData.map(item => ({ ...item, isFavorite: false })));
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('menu-data', JSON.stringify(items));
        }
    }, [items, isLoaded]);

    const toggleFavorite = (id) => {
        setItems(prevItems =>
            prevItems.map(item =>
                item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
            )
        );
    };

    const addItem = (newItem) => { setItems(prevItems => [...prevItems, newItem]); };

    const deleteItem = (id) => {
        if (window.confirm("Ви дійсно хочете видалити цю страву?")) {
            setItems(prevItems => prevItems.filter(item => item.id !== id));
        }
    };

    const filteredItems = activeCategory === "Всі страви"
        ? items
        : items.filter(item => item.category === activeCategory);

    const favoriteCount = items.filter(item => item.isFavorite).length;

    return (
        <ThemeProvider>
            <div className="app-container">
                <Header
                    title="MenuApp"
                    favoriteCount={favoriteCount}
                    activeCategory={activeCategory}
                    onCategoryChange={setActiveCategory}
                    categories={categories}
                />

                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/menu" element={
                        <Main
                            items={filteredItems}
                            onToggleFavorite={toggleFavorite}
                            onAddItem={addItem}
                            onDeleteItem={deleteItem}
                            categories={categories}
                        />
                    } />
                    <Route path="/dish/:id" element={<DishDetailsPage items={items} />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>

                <Footer />
            </div>
        </ThemeProvider>
    );
}

export default App;