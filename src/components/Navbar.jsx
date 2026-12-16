function Navbar({ cartCount, onCartClick, onHomeClick }) {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <h2 className="logo" onClick={onHomeClick}>
                    CST Shop Thingie
                </h2>

                <div className="nav-links">
                    <button onClick={onHomeClick}>
                        Home
                    </button>

                    <button className="cart-button" onClick={onCartClick}>
                        <span>Shopping Cart</span>
                        <span className="cart-count">{cartCount}</span>
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;