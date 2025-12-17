import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div className="bg-gray-200 h-40 ">
      <h1 className="ml-[45%]">Mahsulotlar ro'yxati</h1>

      {products.map(item => (
        <div key={item.id} className="ml-[10%]">
          <Link to={`/product/${item.id}`}>
            <h3>{item.name}</h3>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default Home;
