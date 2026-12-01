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

function ProductList() {
    const [products, setProducts] = useState([]);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = () => {
        axios.get("http://127.0.0.1:8000/api/products/")
            .then(response => {
                setProducts(response.data);
            });
    };
   const addProduct = () => {
        axios.post("http://127.0.0.1:8000/api/products/", {
            name: name,
            price: price
        })
        .then(() => {
            loadProducts();
            setName("");
            setPrice("");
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

            <button onClick={addProduct}>Save</button>
            <hr />
            <h2>Products</h2>
            {products.map(product => (
                <div key={product.id}>
                    <p>{product.name}</p>
                    <p>{product.price}</p>
                </div>
            ))}
        </div>
    );
}

export default ProductList;
