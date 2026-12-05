// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// function ProductList() {
//     const [products, setProducts] = useState([]);
//  useEffect(() => {
//         axios.get('http://127.0.0.1:8000/api/products/')
//         .then(response => {
//             setProducts(response.data);
//         })
//         .catch(error => {
//             console.log(error);
//         });
//     }, []);

//     return (
//         <div>
//             <h2>Products</h2>
// {products.map(product => (
//                 <div key={product.id}>
//                     <p>{product.name}</p>
//                     <p>{product.price}</p>
//                 </div>
//             ))}
//         </div>
//     );
// }

// export default ProductList;



import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL =
    process.env.REACT_APP_API_URL || "http://127.0.0.1:8000";

function ProductList() {
    const [products, setProducts] = useState([]);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Load products when component starts
    useEffect(() => {
        loadProducts();
    }, []);

    // GET: Display all products
    const loadProducts = () => {
        setLoading(true);
        setError("");

        const url = `${API_URL}/api/products/`;

        axios.get(url)
            .then(response => {
                setProducts(response.data);
            })
            .catch(error => {
                console.log("Requested URL:", error.config?.url);
                console.log("Status:", error.response?.status);
                console.log("Response:", error.response?.data);

                setError(
                    `Unable to load products. Status: ${
                        error.response?.status || "Network Error"
                    }`
                );
            })
            .finally(() => {
                setLoading(false);
            });
    };

    // POST: Add a new product
    const addProduct = () => {
        if (!name.trim() || !price) {
            alert("Please enter product name and price.");
            return;
        }

        setError("");

        const url = `${API_URL}/api/products/`;

        axios.post(url, {
            name: name,
            price: Number(price)
        })
        .then(response => {
            console.log("Product added:", response.data);

            setName("");
            setPrice("");

            loadProducts();
        })
        .catch(error => {
            console.log("Requested URL:", error.config?.url);
            console.log("Status:", error.response?.status);
            console.log("Response:", error.response?.data);

            setError(
                `Unable to add product. Status: ${
                    error.response?.status || "Network Error"
                }`
            );
        });
    };

    return (
        <div>
            <h2>Add Product</h2>

            <input
                type="text"
                placeholder="Product Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />

            <button onClick={addProduct}>
                Save
            </button>

            <hr />

            <h2>Products</h2>

            {loading && <p>Loading products...</p>}

            {error && (
                <p style={{ color: "red" }}>{error}</p>
            )}

            {!loading && products.map(product => (
                <div key={product.id}>
                    <p>{product.name}</p>
                    <p>{product.price}</p>
                </div>
            ))}

            {!loading && products.length === 0 && !error && (
                <p>No products available.</p>
            )}
        </div>
    );
}

export default ProductList;

