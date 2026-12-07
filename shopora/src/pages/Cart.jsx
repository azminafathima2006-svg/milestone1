
import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Cart() {

    const {
        cart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity
    } = useContext(CartContext);

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    if (cart.length === 0) {
        return (
            <main className="empty-cart">
                <h1>Your Cart is Empty 🛒</h1>
                <p>Looks like you haven't added anything yet.</p>
                <Link to="/">Continue Shopping</Link>
            </main>
        );
    }

    return (

        <main className="cart-page">

            <h1>Shopping Cart</h1>

            <div className="cart-items">

                {cart.map(item => (

                    <div className="cart-item" key={item.id}>

                        <img
                            src={item.image}
                            alt={item.title}
                        />

                        <div className="cart-info">

                            <h3>{item.title}</h3>

                            <p>${item.price.toFixed(2)}</p>

                            <div className="quantity-controls">

                                <button
                                    onClick={() => decreaseQuantity(item.id)}
                                >
                                    -
                                </button>

                                <span>{item.quantity}</span>

                                <button
                                    onClick={() => increaseQuantity(item.id)}
                                >
                                    +
                                </button>

                            </div>

                            <button
                                onClick={() => removeFromCart(item.id)}
                            >
                                Remove
                            </button>

                        </div>

                    </div>

                ))}

            </div>

            <div className="cart-summary">

                <h2>Order Summary</h2>

                <h3>
                    Grand Total: ${total.toFixed(2)}
                    <Link to="/checkout" className="checkout-btn">
    Proceed to Checkout →
</Link>
                </h3>

                <button onClick={() => alert("Checkout coming soon!")}>
                    Proceed to Checkout
                </button>

                <br /><br />

                <Link to="/">Continue Shopping</Link>

            </div>

        </main>

    );
}

export default Cart;
