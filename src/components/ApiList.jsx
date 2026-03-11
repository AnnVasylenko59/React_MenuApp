import React, { useState, useEffect } from 'react';

const ApiList = () => {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchRecipes() {
            try {
                setLoading(true);
                setError(null);

                const response = await fetch('https://dummyjson.com/recipes?limit=4');

                if (!response.ok) {
                    throw new Error(`Помилка сервера: HTTP ${response.status}`);
                }

                const data = await response.json();
                setRecipes(data.recipes);
            } catch (err) {
                setError(err.message || 'Невідома помилка завантаження');
            } finally {
                setLoading(false);
            }
        }

        fetchRecipes();
    }, []);

    return (
        <section style={{ marginTop: '60px', borderTop: '2px dashed #dee2e6', paddingTop: '40px' }}>
            <h2 className="main-title" style={{ fontSize: '2rem', marginBottom: '20px' }}>
                Рекомендації від шефа (API)
            </h2>

            {loading && (
                <div style={{ padding: '20px', textAlign: 'center', fontSize: '1.2rem', color: '#6c757d' }}>
                    ⏳ Шукаємо найкращі страви...
                </div>
            )}

            {error && (
                <div style={{ backgroundColor: '#fff3cd', color: '#856404', padding: '15px', borderRadius: '8px', border: '1px solid #ffeeba' }}>
                    ⚠️ <b>Упс!</b> {error}
                </div>
            )}

            {!loading && !error && (
                <div className="menu-grid">
                    {recipes.map(recipe => {
                        const fakePrice = Math.floor(recipe.caloriesPerServing / 1.5);

                        const category = recipe.mealType && recipe.mealType.length > 0 ? recipe.mealType[0] : "Авторська";

                        const shortDesc = recipe.ingredients ? recipe.ingredients.slice(0, 3).join(', ') + '...' : 'Секретний рецепт від шефа';

                        return (
                            <article key={recipe.id} className="menu-card">
                                <div className="card-image">
                                    <img src={recipe.image} alt={recipe.name} />
                                </div>

                                <div className="card-header">
                                    <span className="tag">
                                        {category === 'Dinner' ? 'Вечеря' : category === 'Lunch' ? 'Обід' : 'Спеціальне'}
                                    </span>
                                    <span className="price">₴{fakePrice}</span>
                                </div>

                                <h2 className="item-title" style={{fontSize: '1.1rem'}}>{recipe.name}</h2>
                                <p className="item-desc">{shortDesc}</p>

                                <div className="card-actions">
                                    <button className="select-btn" style={{flex: 1}}>Вибрати</button>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}
        </section>
    );
};

export default ApiList;