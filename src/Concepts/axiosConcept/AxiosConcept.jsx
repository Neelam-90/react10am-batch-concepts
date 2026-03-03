import axios from "axios";
import React, { useEffect, useState } from "react";

const AxiosConcept = () => {
  const [products, setProducts] = useState([]);
  const fdata = async () => {
    const { data } = await axios.get("https://fakestoreapi.com/products");
    setProducts(data);
  };
  useEffect(() => {
    fdata();
  }, []);
  return (
    <div>
      <h1>AxiosConcept</h1>

      {products.length === 0 ? (
        <p>Loading...</p>
      ) : (
        products.map((product, idx) => <h3 key={idx}>{product.title}</h3>)
      )}
    </div>
  );
};
export default AxiosConcept;
