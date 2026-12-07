
import { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import indianProducts from "../data/indianProducts";
function Home() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [sort, setSort] = useState("default");

    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        async function fetchProducts() {
            try {
                setLoading(true);
                setError("");

                const [fakeResponse, fashionResponse] =
                    await Promise.all([
                        fetch("https://fakestoreapi.com/products"),
                        fetch("https://dummyjson.com/products?limit=100")
                    ]);

                if (!fakeResponse.ok || !fashionResponse.ok) {
                    throw new Error("Failed to fetch products");
                }

                const fakeProducts = await fakeResponse.json();
                const fashionData = await fashionResponse.json();

                // Women's fashion products
                const fashionProducts = fashionData.products
                    .filter(product =>
                        [
                            "womens-dresses",
                            "tops",
                            "womens-shoes",
                            "womens-bags",
                            "womens-jewellery"
                        ].includes(product.category)
                    )
                    .map(product => ({
                        ...product,
                        id: product.id + 10000,
                        image: product.thumbnail || product.images[0],
                        rating: {
                            rate: product.rating,
                            count: product.reviews?.length || 0
                        }
                    }));

                const allProducts = [
                    ...fakeProducts,
                    ...fashionProducts,
                    ...indianProducts
                ];

                setProducts(allProducts);

                const allCategories = [
                    ...new Set(allProducts.map(p => p.category))
                ];

                setCategories(allCategories);

            } catch (err) {
                setError("Unable to load products. Please try again.");
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []);

    let filteredProducts = products.filter(product => {
        const matchesSearch = product.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            category === "all" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    if (sort === "low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    if (loading) return <Loader />;

    if (error) {
        return (
            <div className="error-message">
                <h2>{error}</h2>
                <button onClick={() => window.location.reload()}>
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <main className="home-page">
            <section className="hero">
                <h1>Discover Your Style</h1>
                <p>Find amazing products at amazing prices.</p>
                <a href="#products">Shop Now</a>
            </section>

            <section className="products-section" id="products">
                <h2>Explore Our Products</h2>

                <div className="filter-container">
                    <input
                        type="search"
                        placeholder="Search products..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />

                    <select
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                    >
                        <option value="all">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat} value={cat}>
                                {cat.replaceAll("-", " ")}
                            </option>
                        ))}
                    </select>

                    <select
                        value={sort}
                        onChange={e => setSort(e.target.value)}
                    >
                        <option value="default">Default Sorting</option>
                        <option value="low">Price: Low to High</option>
                        <option value="high">Price: High to Low</option>
                    </select>
                </div>

                <div className="product-grid">
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map(product => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                addToCart={addToCart}
                            />
                        ))
                    ) : (
                        <p className="empty-message">
                            No products found!
                        </p>
                    )}
                </div>
            </section>
        </main>
    );
}

export default Home;

