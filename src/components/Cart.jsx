import CartItem from "./CartItem";

function Cart({
    cart,
    subtotal,
    gst,
    qst,
    total,
    onIncrease,
    onDecrease,
    onRemove
}) {
    return (
        <section className="cart-section">
            <h1>Shopping Cart</h1>

            {cart.length === 0 ? (
                <div className="empty-cart">
                    <h2>Your cart is empty</h2>
                    <p>Add some products to get started!</p>
                </div>
            ) : (
                <div className="cart-layout">
                    <div className="cart-items">
                        {cart.map(item => (
                            <CartItem
                                key={item.id}
                                item={item}
                                onIncrease={onIncrease}
                                onDecrease={onDecrease}
                                onRemove={onRemove}
                            />
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h2>Order Summary</h2>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>

                        <div className="summary-row">
                            <span>GST (5%)</span>
                            <span>${gst.toFixed(2)}</span>
                        </div>

                        <div className="summary-row">
                            <span>QST (9.975%)</span>
                            <span>${qst.toFixed(2)}</span>
                        </div>

                        <div className="summary-row total-row">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>

                        <button className="checkout-button">
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}

export default Cart;