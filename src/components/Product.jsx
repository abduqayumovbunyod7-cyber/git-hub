import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Product = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <h2>Yuklanmoqda...</h2>;

  return (
    <div className="">
      <h1>{product.name}</h1>
      <h3>Narxi: ${product.price}</h3>
    </div>
  );
};

export default Product;
