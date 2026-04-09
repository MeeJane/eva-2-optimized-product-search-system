import React, { useEffect, useState } from "react";
import api from "../services/api";

function Categories() {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        api.get("/categories/")
            .then(res => setCategories(res.data))
            .catch(err => console.log(err));
    }, []);

    return (
        <div className="my-5">
            <h3 className="mb-4 text-center">Categories</h3>

            <div className="row">
                {categories.map(cat => (
                    <div className="col-md-4 mb-4" key={cat.id}>
                        <div className="category-card text-center">

                            <img
                                src={cat.image}
                                alt={cat.name}
                                className="category-img"
                            />

                            <h5 className="category-title">{cat.name}</h5>

                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Categories;