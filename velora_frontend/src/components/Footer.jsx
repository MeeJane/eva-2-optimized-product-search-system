import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaGlobe } from "react-icons/fa";

function Footer() {
    return (
        <footer className="footer">
            <div className="container py-5">

                <div className="row">

                    {/* Brand */}
                    <div className="col-md-4 mb-4">
                        <h3 className="fw-bold">Velora</h3>
                        <p>
                            Discover premium products with seamless shopping experience.
                        </p>
                    </div>

                    {/* Links */}
                    <div className="col-md-2 mb-4">
                        <h6>Quick Links</h6>
                        <ul className="footer-list">
                            <li>Home</li>
                            <li>Categories</li>
                            <li>Deals</li>
                            <li>Contact</li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div className="col-md-3 mb-4">
                        <h6>Top Categories</h6>
                        <ul className="footer-list">
                            <li>Fashion</li>
                            <li>Electronics</li>
                            <li>Beauty</li>
                            <li>Accessories</li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="col-md-3 mb-4">
                        <h6>Stay Updated</h6>
                        <div className="newsletter-box">
                            <input type="email" placeholder="Enter email" />
                            <button>→</button>
                        </div>
                    </div>

                </div>

                <hr />

                {/* Bottom */}
                <div className="d-flex justify-content-between flex-wrap align-items-center">
                    <p>© 2026 Velora. All rights reserved.</p>

                    {/* 🌐 Real Icons */}
                    <div className="social-icons">
                        <FaGlobe />
                        <FaFacebook />
                        <FaInstagram />
                        <FaTwitter />
                    </div>
                </div>

            </div>
        </footer>
    );
}

export default Footer;