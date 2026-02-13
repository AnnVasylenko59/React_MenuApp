import MenuList from './MenuList';

const Main = ({ items }) => {
    return (
        <main className="container">
            <h1 className="main-title">Меню нашого закладу</h1>
            <MenuList items={items} />
        </main>
    );
};

export default Main;