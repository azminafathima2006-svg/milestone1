
import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Wishlist() {

    const { wishlist, toggleWishlist } =
        useContext(CartContext);

    return (
        <main className="cart-page">

            <h1>My Wishlist ❤️</h1>

            {wishlist.length === 0 ? (

                <div className="empty-cart">
                    <h2>Your Wishlist is Empty!</h2>
                    <p>Add your favourite products here.</p>
                    <Link to="/">Explore Products</Link>
                </div>

            ) : (

                <div className="product-grid">

                    {wishlist.map(product => (

                        <div className="product-card" key={product.id}>

                            <Link to={`/product/${product.id}`}>
                                <img
                                    src={product.image}
                                    alt={product.title}
                                />

                                <h3>{product.title}</h3>
                            </Link>

                            <p className="price">
                                ${product.price.toFixed(2)}
                            </p>

                            <button
                                className="wishlist-btn"
                                onClick={() => toggleWishlist(product)}
                            >
                                ❤️ Remove
                            </button>

                        </div>

                    ))}

                </div>

            )}

        </main>
    );
}

export default Wishlist;
