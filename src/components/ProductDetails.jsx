function ProductDetails({ product, onClose, onAddToCart }) {
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="product-modal"
                onClick={event => event.stopPropagation()}
            >
                <button className="close-button" onClick={onClose}>
                    &times;
                </button>

                <img
                    src={product.images?.[0] || product.thumbnail}
                    alt={product.title}
                    className="modal-image"
                />

                <div className="modal-info">
                    <span className="product-category">
                        {product.category}
                    </span>

                    <h2>{product.title}</h2>

                    <p>{product.description}</p>

                    <p className="product-rating">
                        ★ {product.rating} / 5
                    </p>

                    <h3 className="product-price">
                        ${product.price.toFixed(2)}
                    </h3>

                    <button
                        className="add-button"
                        onClick={() => {
                            onAddToCart(product);
                            onClose();
                        }}
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductDetails;