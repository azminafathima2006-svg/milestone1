
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Orders() {

    const [orders, setOrders] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem("shopora-orders")
            ) || [];
        } catch {
            return [];
        }
    });

    const [selectedOrder, setSelectedOrder] = useState(null);

    useEffect(() => {
        localStorage.setItem(
            "shopora-orders",
            JSON.stringify(orders)
        );
    }, [orders]);

    // CANCEL ORDER
    function cancelOrder(id) {
        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmCancel) return;

        setOrders(previous =>
            previous.map(order =>
                order.id === id
                    ? { ...order, status: "Cancelled" }
                    : order
            )
        );
    }

    // TRACK ORDER
    function trackOrder(order) {
        setSelectedOrder(order);
    }

    return (
        <main className="orders-page">

            <h1>My Orders 📦</h1>

            {orders.length === 0 ? (

                <div className="empty-orders">
                    <h2>No Orders Yet!</h2>
                    <p>Your orders will appear here.</p>
                    <Link to="/">Start Shopping</Link>
                </div>

            ) : (

                <div className="orders-list">

                    {orders.map(order => (

                        <div className="order-card" key={order.id}>

                            <h2>Order #{order.id}</h2>

                            <p>Date: {order.date}</p>

                            <p>Customer: {order.customer}</p>

                            <p>Payment: {order.payment}</p>

                            <h3>
                                Total: ${Number(order.total).toFixed(2)}
                            </h3>

                            <span className="order-status">
                                {order.status || "Order Placed"}
                            </span>

                            <div className="order-actions">

                                <button
                                    onClick={() => trackOrder(order)}
                                >
                                    Track Order
                                </button>

                                <button
                                    onClick={() => setSelectedOrder(order)}
                                >
                                    View Details
                                </button>

                                {order.status !== "Cancelled" && (
                                    <button
                                        className="cancel-btn"
                                        onClick={() => cancelOrder(order.id)}
                                    >
                                        Cancel Order
                                    </button>
                                )}

                            </div>

                        </div>

                    ))}

                </div>
            )}

            {selectedOrder && (

                <div className="order-modal">

                    <div className="order-modal-content">

                        <button
                            className="close-btn"
                            onClick={() => setSelectedOrder(null)}
                        >
                            ✕
                        </button>

                        <h2>Order Details</h2>

                        <p>Order ID: #{selectedOrder.id}</p>
                        <p>Customer: {selectedOrder.customer}</p>
                        <p>Date: {selectedOrder.date}</p>
                        <p>Payment: {selectedOrder.payment}</p>

                        <h3>Products</h3>

                        {selectedOrder.items?.map(item => (

                            <div key={item.id} className="order-product">

                                <img
                                    src={item.image}
                                    alt={item.title}
                                />

                                <div>
                                    <p>{item.title}</p>
                                    <p>Quantity: {item.quantity}</p>
                                    <p>
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </p>
                                </div>

                            </div>

                        ))}

                        <h3>
                            Total: ${Number(selectedOrder.total).toFixed(2)}
                        </h3>

                        <h3>Order Tracking</h3>

                        <p>
                            Status: {selectedOrder.status || "Order Placed"}
                        </p>

                        <div className="tracking-steps">
                            <span>✓ Order Placed</span>
                            <span>
                                {selectedOrder.status === "Cancelled"
                                    ? "✕ Cancelled"
                                    : "○ Processing"}
                            </span>
                            <span>○ Shipped</span>
                            <span>○ Delivered</span>
                        </div>

                    </div>

                </div>

            )}

        </main>
    );
}

export default Orders;
