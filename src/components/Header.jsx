import Logo from './Logo';

const Header = ({ title }) => {
    return (
        <header className="navbar">
            <div className="nav-content">
                <Logo text={title} />
                <nav className="filter-buttons">
                    <span className="filter-btn active">Всі страви</span>
                    <span className="filter-btn">Сніданки</span>
                    <span className="filter-btn">Обіди</span>
                    <span className="filter-btn">Напої</span>
                </nav>
            </div>
        </header>
    );
};

export default Header;