import React from "react";
import Navbar from "../components/Navbar";
import Carousel from "../components/Carousel";
import Ticker from "../components/Ticker";
import Search from "../components/Search";
import Categories from "../components/Categories";
import Products from "../components/Products";
import Footer from "../components/Footer";

function Home() {
    return (
        <>
            {/* 🧭 Navbar */}
            <Navbar />

            {/* 🎞️ Hero Section */}
            <Carousel />

            {/* 📢 Offers Ticker */}
            <Ticker />

            {/* 🔍 Search Section (MAIN FEATURE) */}
            <Search />

            {/* 🗂️ Categories */}
            <div className="container">
                <Categories />
            </div>

            {/* ⭐ Featured Products */}
            <div className="container">
                <Products />
            </div>

            {/* 🦶 Footer */}
            <Footer />
        </>
    );
}

export default Home;