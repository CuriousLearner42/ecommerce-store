function CartItem({ item, onIncrease, onDecrease, onRemove }) {
    return (
        <div className="cart-item">
            <img src={item.thumbnail} alt={item.title} />

            <div className="cart-item-info">
                <h3>{item.title}</h3>

                <p>${item.price.toFixed(2)} each</p>

                <p className="cart-item-total">
                    ${(item.price * item.quantity).toFixed(2)}
                </p>

                <div className="quantity-controls">
                    <button onClick={() => onDecrease(item.id)}>
                        -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => onIncrease(item.id)}>
                        +
                    </button>

                    <button
                        className="remove-button"
                        onClick={() => onRemove(item.id)}
                    >
                        Remove
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CartItem;