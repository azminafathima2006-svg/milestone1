
import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {

    // CART STATE
    const [cart, setCart] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem("shopora-cart")
            ) || [];
        } catch {
            return [];
        }
    });

    // WISHLIST STATE
    const [wishlist, setWishlist] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem("shopora-wishlist")
            ) || [];
        } catch {
            return [];
        }
    });

    // SAVE CART
    useEffect(() => {
        localStorage.setItem(
            "shopora-cart",
            JSON.stringify(cart)
        );
    }, [cart]);

    // SAVE WISHLIST
    useEffect(() => {
        localStorage.setItem(
            "shopora-wishlist",
            JSON.stringify(wishlist)
        );
    }, [wishlist]);

    // ADD TO CART
    function addToCart(product) {
        setCart(previousCart => {
            const existing = previousCart.find(
                item => item.id === product.id
            );

            if (existing) {
                return previousCart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [
                ...previousCart,
                { ...product, quantity: 1 }
            ];
        });
    }

    // REMOVE FROM CART
    function removeFromCart(id) {
        setCart(previousCart =>
            previousCart.filter(item => item.id !== id)
        );
    }

    // INCREASE QUANTITY
    function increaseQuantity(id) {
        setCart(previousCart =>
            previousCart.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    }

    // DECREASE QUANTITY
    function decreaseQuantity(id) {
        setCart(previousCart =>
            previousCart
                .map(item =>
                    item.id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter(item => item.quantity > 0)
        );
    }

    // ADD OR REMOVE WISHLIST
    function toggleWishlist(product) {
        setWishlist(previous => {
            const exists = previous.some(
                item => item.id === product.id
            );

            if (exists) {
                return previous.filter(
                    item => item.id !== product.id
                );
            }
            return [...previous, product];
        });
    }
function clearCart() {
  setCart([]);
}
    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                increaseQuantity,
                decreaseQuantity,
                clearCart,
                wishlist,
                toggleWishlist
            }}
        >
            {children}
        </CartContext.Provider>
    );
}
