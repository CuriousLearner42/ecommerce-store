function ProductCard({ product, onAddToCart, onViewDetails }) {
    return (
        <div className="product-card">
            <div className="product-image-container">
                <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="product-image"
                />
            </div>

            <div className="product-info">
                <span className="product-category">
                    {product.category}
                </span>

                <h3>{product.title}</h3>

{/* I added a star I copied off of google for these because I didn't know if my win+v emoji tray star would work*/}
                <p className="product-rating">
                    ★ {product.rating} / 5
                </p>

                <p className="product-price">
                    ${product.price.toFixed(2)}
                </p>

                <div className="product-actions">
                    <button
                        className="details-button"
                        onClick={() => onViewDetails(product)}
                    >
                        View Details
                    </button>

                    <button
                        className="add-button"
                        onClick={() => onAddToCart(product)}
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;