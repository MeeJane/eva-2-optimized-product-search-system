import React, { useState } from "react";
import api from "../services/api";

function Search() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [listening, setListening] = useState(false);

    // 🔍 Handle typing search
    const handleSearch = async (value) => {
        setQuery(value);

        if (value.length < 2) {
            setResults([]);
            return;
        }

        try {
            const res = await api.get(`/search/?q=${value}`);
            setResults(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    // 🎤 Voice search
    const handleVoice = () => {
        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert("Voice search not supported in this browser");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = "en-US";

        recognition.start();
        setListening(true);

        recognition.onresult = (event) => {
            const text = event.results[0][0].transcript;
            setQuery(text);
            handleSearch(text);
            setListening(false);
        };

        recognition.onerror = () => {
            setListening(false);
        };
    };

    return (
        <div className="my-5 text-center">
            <h3 className="mb-4">Search Products</h3>

            {/* 🔍 Input */}
            <div className="search-box mx-auto">

                <input
                    type="text"
                    placeholder="Search in Velora..."
                    value={query}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="search-input"
                />

                {/* 🎤 Mic */}
                <button className="mic-btn" onClick={handleVoice}>
                    🎤
                </button>

            </div>

            {listening && <p>🎤 Listening...</p>}

            {/* Results */}
            <div className="row mt-4">
                {results.map(item => (
                    <div className="col-md-4 mb-4" key={item.id}>
                        <div className="product-card">

                            <img src={item.image} className="product-img" />

                            <h5>{item.name}</h5>
                            <p>{item.description}</p>
                            <h6 style={{ color: "#64DFDF" }}>₹{item.price}</h6>

                        </div>
                    </div>
                ))}
            </div>

            {results.length === 0 && query.length > 1 && (
                <p>No results found</p>
            )}
        </div>
    );
}

export default Search;