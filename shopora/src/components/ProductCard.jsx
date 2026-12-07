
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";
function ProductCard({ product, addToCart }) {

    const { wishlist, toggleWishlist } =
        useContext(CartContext);

    const isWishlisted = wishlist.some(
        item => item.id === product.id
    );

    return (
        <div className="product-card">

            <button
                className="wishlist-btn"
                onClick={() => toggleWishlist(product)}
            >
                {isWishlisted ? "❤️" : "🤍"}
            </button>

            <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.title} />
                <h3>{product.title}</h3>
            </Link>

           <p className="price">
    {product.currency === "INR"
        ? `₹${product.price.toLocaleString("en-IN")}`
        : formatPrice(product.price)}
</p>
            <button
                className="add-btn"
                onClick={() => addToCart(product)}
            >
                Add to Cart
            </button>

        </div>
    );
}

export default ProductCard;
