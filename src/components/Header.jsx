import React from 'react';
import { NavLink } from 'react-router-dom';
import Logo from './Logo';
import { useTheme } from '../context/ThemeContext';

const Header = ({ title, favoriteCount, activeCategory, onCategoryChange, categories }) => {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="navbar">
            <div className="nav-content">
                <Logo text={title} />

                <nav className="main-nav" style={{ display: 'flex', gap: '15px' }}>
                    <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Головна</NavLink>
                    <NavLink to="/menu" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Меню</NavLink>
                    <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Про нас</NavLink>
                </nav>

                <div className="header-right">
                    <nav className="filter-buttons">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                                onClick={() => onCategoryChange(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </nav>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div className="favorite-counter">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#ff4757" className="heart-icon">
                                <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.696 2.25 5.42 4.867 2.8 7.938 2.8c1.848 0 3.618.95 4.699 2.462C13.747 3.75 15.518 2.8 17.366 2.8c3.071 0 5.688 2.62 5.688 5.896 0 3.478-2.437 6.664-4.739 8.807a25.04 25.04 0 01-4.244 3.17 15.247 15.247 0 01-.405.23l-.022.013-.007.003z" />
                            </svg>
                            <span>Обрано: <strong>{favoriteCount}</strong></span>
                        </div>

                        <button
                            onClick={toggleTheme}
                            className="filter-btn"
                            style={{ border: '1px solid var(--gray)', padding: '6px 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            title="Перемкнути тему"
                        >
                            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;