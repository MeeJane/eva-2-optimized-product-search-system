import React, { useEffect, useState } from "react";
import api from "../services/api";

function Products() {
    const [products, setProducts] = useState([]);
    const [fav, setFav] = useState(false);

    useEffect(() => {
        api.get("/products/")
            .then(res => setProducts(res.data))
            .catch(err => console.log(err));
    }, []);

    return (
        <div className="my-5">
            <h3 className="mb-4 text-center">Featured Products</h3>

            <div className="row">
                {products.map(item => (
                    <div className="col-md-4 mb-4" key={item.id}>
                        <div className="product-card">

                            {/* ❤️ Wishlist */}
                            <div
                                className="wishlist-icon"
                                onClick={() => setFav(!fav)}
                            >
                                {fav ? "❤️" : "🤍"}
                            </div>

                            {/* Image */}
                            <div className="product-img-wrapper">
                                <img src={item.image} alt={item.name} className="product-img" />
                            </div>

                            {/* Content */}
                            <div className="product-content">
                                <h5 className="product-title">{item.name}</h5>
                                <p className="product-desc">{item.description}</p>

                                <div className="d-flex justify-content-between align-items-center">
                                    <span className="product-price">₹{item.price}</span>
                                    <span className="badge bg-light text-dark">
                                        {item.category_name}
                                    </span>
                                </div>

                                {/* 🛒 Buy Button */}
                                <button className="buy-btn mt-3 w-100">
                                    🛒 Buy Now
                                </button>
                            </div>

                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Products;