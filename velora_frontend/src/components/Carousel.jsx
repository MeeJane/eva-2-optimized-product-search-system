import React from "react";

function Carousel() {
    return (
        <div id="heroCarousel" className="carousel slide container mt-4" data-bs-ride="carousel">

            <div className="carousel-inner rounded-4 overflow-hidden">

                {/* Slide 1 */}
                <div className="carousel-item active">
                    <img
                        src="https://www.azafashions.com/blog/wp-content/uploads/2025/09/featured-iamge-1.jpg"
                        className="d-block w-100"
                        style={{ height: "400px", objectFit: "cover" }}
                    />
                    <div className="carousel-caption glass">
                        <h3>🔥 50% OFF Fashion</h3>
                        <p>Upgrade your style with trending outfits</p>
                    </div>
                </div>

                {/* Slide 2 */}
                <div className="carousel-item">
                    <img
                        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
                        className="d-block w-100"
                        style={{ height: "400px", objectFit: "cover" }}
                    />
                    <div className="carousel-caption glass">
                        <h3>👟 Trending Footwear</h3>
                        <p>Comfort meets performance</p>
                    </div>
                </div>

                {/* Slide 3 */}
                <div className="carousel-item">
                    <img
                        src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
                        className="d-block w-100"
                        style={{ height: "400px", objectFit: "cover" }}
                    />
                    <div className="carousel-caption glass">
                        <h3>📱 Smart Electronics</h3>
                        <p>Upgrade your gadgets today</p>
                    </div>
                </div>

            </div>

            {/* Controls */}
            <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
                <span className="carousel-control-prev-icon"></span>
            </button>

            <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
                <span className="carousel-control-next-icon"></span>
            </button>

        </div>
    );
}

export default Carousel;