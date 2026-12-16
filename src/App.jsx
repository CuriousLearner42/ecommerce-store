import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Searchbar from "./components/Searchbar";
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import "./App.css";

function App() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showCart, setShowCart] = useState(false);

    const [cart, setCart] = useState(() => {
        try {
            const savedCart = localStorage.getItem("shoppingCart");
            return savedCart ? JSON.parse(savedCart) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        async function fetchProducts() {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    "https://dummyjson.com/products?limit=20"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products.");
                }

                const data = await response.json();
                setProducts(data.products);
            } catch (error) {
                setError("Unable to load products. Please try again.");
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem("shoppingCart", JSON.stringify(cart));
        } catch {
            console.error("Unable to save shopping cart.");
        }
    }, [cart]);

    function addToCart(product) {
        setCart(previousCart => {
            const existingProduct = previousCart.find(
                item => item.id === product.id
            );

            if (existingProduct) {
                return previousCart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...previousCart, { ...product, quantity: 1 }];
        });
    }

    function increaseQuantity(id) {
        setCart(previousCart =>
            previousCart.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    }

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

    function removeFromCart(id) {
        setCart(previousCart =>
            previousCart.filter(item => item.id !== id)
        );
    }

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const gst = Math.round(subtotal * 0.05 * 100) / 100;
    const qst = Math.round(subtotal * 0.09975 * 100) / 100;
    const total = subtotal + gst + qst;

    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="app">
            <Navbar
                cartCount={cartCount}
                onCartClick={() => setShowCart(!showCart)}
                onHomeClick={() => {
                    setShowCart(false);
                    setSelectedProduct(null);
                }}
            />

            <main className="main-content">
                {showCart ? (
                    <Cart
                        cart={cart}
                        subtotal={subtotal}
                        gst={gst}
                        qst={qst}
                        total={total}
                        onIncrease={increaseQuantity}
                        onDecrease={decreaseQuantity}
                        onRemove={removeFromCart}
                    />
                ) : (
                    <>
                        <section className="store-heading">
                            <h1>Discover our collection</h1>
                            <p>Find something you'll love.</p>
                        </section>

                        <Searchbar
                            search={search}
                            setSearch={setSearch}
                        />

                        {loading ? (
                            <div className="status-message">
                                <div className="loader"></div>
                                <p>Loading products...</p>
                            </div>
                        ) : error ? (
                            <div className="status-message error-message">
                                <p>{error}</p>
                                <button onClick={() => window.location.reload()}>
                                    Try again
                                </button>
                            </div>
                        ) : filteredProducts.length === 0 ? (
                            <div className="status-message">
                                <h2>No products found</h2>
                                <p>Try searching for something else.</p>
                            </div>
                        ) : (
                            <ProductList
                                products={filteredProducts}
                                onAddToCart={addToCart}
                                onViewDetails={setSelectedProduct}
                            />
                        )}
                    </>
                )}
            </main>

            {selectedProduct && (
                <ProductDetails
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                    onAddToCart={addToCart}
                />
            )}
        </div>
    );
}

export default App;