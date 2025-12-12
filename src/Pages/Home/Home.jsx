import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../redux/productSlice";
import ProductCard from "../../Components/ProductCard/ProductCard";
import ProductModal from "../../Components/ProductModal/ProductModal";
import SearchFilter from "../../Components/SearchFilter/SearchFilter";
import "./home.css";

const Home = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.products);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filteredProducts = items.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <SearchFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <div className="product-list">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} onClick={() => setSelectedProduct(product)} />
        ))}
      </div>

      {selectedProduct && <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
    </div>
  );
};

export default Home;
