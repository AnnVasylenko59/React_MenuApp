import MenuItem from './MenuItem';

const MenuList = ({ items }) => {
    return (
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
    );
};

export default MenuList;