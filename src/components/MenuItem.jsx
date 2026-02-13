const MenuItem = ({ title, price, category, description, img }) => {
    return (
        <article className="menu-card">
            <div className="card-image">
                <img src={img} alt={title} />
            </div>
            <div className="card-header">
                <span className="tag">{category}</span>
                <span className="price">₴{price}</span>
            </div>
            <h2 className="item-title">{title}</h2>
            <p className="item-desc">{description}</p>
            <button className="select-btn">Вибрати</button>
        </article>
    );
};

export default MenuItem;