import MenuItem from './MenuItem';

const Main = ({ items }) => {
    return (
        <main className="container">
            <h1 className="main-title">Меню нашого закладу</h1>
            <section className="menu-grid">
                {items.map((item) => (
                    <MenuItem
                        key={item.id}
                        title={item.title}
                        price={item.price}
                        category={item.category}
                        description={item.desc}
                        img={item.img}
                    />
                ))}
            </section>
        </main>
    );
};

export default Main;