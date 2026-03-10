import React, { useState } from 'react';

const ItemForm = ({ onAddItem, categories, onClose }) => {
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState(categories[1] || '');
    const [description, setDescription] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (title.trim() === '') {
            alert('Будь ласка, введіть назву страви!');
            return;
        }

        const newItem = {
            id: Date.now().toString(),
            title: title.trim(),
            price: Number(price) || 0,
            category: category,
            description: description.trim(),
            img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/No-Image-Placeholder.svg/500px-No-Image-Placeholder.svg.png',
            isFavorite: false
        };

        onAddItem(newItem);
        setShowSuccess(true);

        setTimeout(() => {
            setShowSuccess(false);
            onClose();
        }, 1500);

        setTitle('');
        setPrice('');
        setDescription('');
    };

    const formCategories = categories.filter(cat => cat !== "Всі страви");

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>

                <button className="close-modal-btn" onClick={onClose}>&times;</button>

                <form className="item-form" onSubmit={handleSubmit}>
                    <h2 className="form-title">Додати нову страву</h2>

                    {showSuccess && (
                        <div className="success-msg">
                            ✅ Страву успішно додано!
                        </div>
                    )}

                    <div className="form-group">
                        <label className="form-label">Назва страви:</label>
                        <input
                            className="form-input"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Наприклад: Сирники"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Ціна (₴):</label>
                        <input
                            className="form-input"
                            type="number"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            placeholder="Наприклад: 120"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Категорія:</label>
                        <select
                            className="form-select"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            {formCategories.map((cat, index) => (
                                <option key={index} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Опис (необов'язково):</label>
                        <textarea
                            className="form-textarea"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Короткий опис страви..."
                        />
                    </div>

                    <button type="submit" className="submit-btn">
                        Додати в меню
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ItemForm;