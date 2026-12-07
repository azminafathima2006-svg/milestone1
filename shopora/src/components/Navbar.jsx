
import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar({ darkMode, toggleDarkMode }) {

    const { cart } = useContext(CartContext);

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <header className="navbar">

            <Link to="/" className="logo">
                SHOPORA<span>.</span>
            </Link>

            <nav>
                <NavLink to="/">Home</NavLink>

                <NavLink to="/cart">
                    Cart ({cartCount})
                </NavLink>
                <NavLink to="/wishlist">
    ❤️ Wishlist
</NavLink>
<NavLink to="/orders">
    📦 Orders
</NavLink>
                <button
                    className="theme-toggle"
                    onClick={toggleDarkMode}
                >
                    {darkMode ? "☀️ Light" : "🌙 Dark"}
                </button>
            </nav>

        </header>
    );
}

export default Navbar;
