
import { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import Loader from "../components/Loader";

function ProductDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { addToCart } = useContext(CartContext);

    useEffect(() => {

        async function fetchProduct() {

            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `https://fakestoreapi.com/products/${id}`
                );

                if (!response.ok) {
                    throw new Error("Product not found");
                }

                const data = await response.json();

                setProduct(data);

            } catch (err) {

                setError("Unable to load product details.");

            } finally {

                setLoading(false);

            }
        }

        fetchProduct();

    }, [id]);

    if (loading) {
        return <Loader />;
    }

    if (error || !product) {
        return (
            <div className="error-message">
                <h2>{error || "Product not found"}</h2>
                <Link to="/">Back to Home</Link>
            </div>
        );
    }

    return (

        <main className="product-details">

            <div className="details-image">
                <img
                    src={product.image}
                    alt={product.title}
                />
            </div>

            <div className="details-info">

                <p className="category">
                    {product.category}
                </p>

                <h1>{product.title}</h1>

                <h2>${product.price.toFixed(2)}</h2>

                <p className="rating">
                    ⭐ {product.rating.rate} / 5
                    ({product.rating.count} reviews)
                </p>

                <h3>Product Description</h3>

                <p className="description">
                    {product.description}
                </p>

                <button
                    onClick={() => addToCart(product)}
                    className="add-btn"
                >
                    Add to Cart
                </button>

                <br /><br />

                <Link to="/">
                    ← Continue Shopping
                </Link>

            </div>

        </main>

    );
}

export default ProductDetails;
