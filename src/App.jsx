import React from 'react';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import { menuData } from './data/data.js';
import './styles/App.css';

function App() {
    return (
        <div className="app-container">
            <Header title="MenuApp" />
            <Main items={menuData} />
            <Footer />
        </div>
    );
}

export default App;