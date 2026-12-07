
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Checkout() {

    const { cart, clearCart } = useContext(CartContext);

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
        payment: "Cash on Delivery"
    });

    const [success, setSuccess] = useState(false);

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

   
function handleSubmit(e) {
    e.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const newOrder = {
        id: Date.now(),
        customer: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        payment: form.payment,
        date: new Date().toLocaleString(),
        total: total,
        items: cart
    };

    const oldOrders = JSON.parse(
        localStorage.getItem("shopora-orders") || "[]"
    );

    localStorage.setItem(
        "shopora-orders",
        JSON.stringify([...oldOrders, newOrder])
    );

    clearCart();
setSuccess(true);
}


    if (success) {
        return (
            <main className="checkout-page">
                <div className="success-box">
                    <h1>🎉 Order Placed Successfully!</h1>
                    <p>Thank you for shopping with SHOPORA.</p>
                    <p>Your order total: ${total.toFixed(2)}</p>
                    <Link to="/">Continue Shopping</Link>
                </div>
            </main>
        );
    }

    return (
        <main className="checkout-page">

            <h1>Checkout 🛍️</h1>

            {cart.length === 0 ? (
                <div>
                    <h2>Your cart is empty!</h2>
                    <Link to="/">Shop Now</Link>
                </div>
            ) : (

                <div className="checkout-container">

                    <form onSubmit={handleSubmit}>

                        <h2>Delivery Details</h2>

                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            required
                        />

                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                        />

                        <label>Phone Number</label>
                        <input
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="Enter phone number"
                            pattern="[0-9]{10}"
                            title="Enter a 10-digit phone number"
                            required
                        />

                        <label>Delivery Address</label>
                        <textarea
                            name="address"
                            value={form.address}
                            onChange={handleChange}
                            placeholder="Enter delivery address"
                            required
                        />

                        <label>Payment Method</label>

                        <select
                            name="payment"
                            value={form.payment}
                            onChange={handleChange}
                        >
                            <option value="Cash on Delivery">
                                Cash on Delivery
                            </option>
                        </select>

                        <button type="submit">
                            Place Order
                        </button>

                    </form>

                    <div className="order-summary">

                        <h2>Order Summary</h2>

                        {cart.map(item => (
                            <div key={item.id}>
                                <p>
                                    {item.title} × {item.quantity}
                                </p>
                                <p>
                                    ${(item.price * item.quantity).toFixed(2)}
                                </p>
                            </div>
                        ))}

                        <h3>
                            Total: ${total.toFixed(2)}
                        </h3>

                    </div>

                </div>
            )}

        </main>
    );
}

export default Checkout;
