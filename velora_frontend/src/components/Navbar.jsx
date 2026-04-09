import React from "react";

function Navbar() {
    return (
        <nav
            className="navbar navbar-expand-lg fixed-top"
            style={{
                backdropFilter: "blur(12px)",
                background: "rgba(255,255,255,0.1)",
                borderBottom: "1px solid rgba(255,255,255,0.2)"
            }}
        >
            <div className="container">
                {/* Brand */}
                <a className="navbar-brand fw-bold text-white" href="#">
                    Velora
                </a>

                {/* Toggle (mobile) */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Links */}
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <a className="nav-link text-white" href="#">Home</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link text-white" href="#">Categories</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link text-white" href="#">Deals</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link text-white" href="#">Contact</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;