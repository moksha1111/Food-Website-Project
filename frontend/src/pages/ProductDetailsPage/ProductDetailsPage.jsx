import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useProductStore } from "../../stores/useProductStore";
import "./ProductDetailsPage.css";
import { useCartStore } from "../../stores/useCartStore";
import { ShoppingCart } from "lucide-react";
import { useUserStore } from "../../stores/useUserStore";

const ProductDetailsPage = () => {
  const { user } = useUserStore();
  const { id } = useParams();
  const { getProduct } = useProductStore();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCartStore();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const productData = await getProduct(id);
        setProduct(productData);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    fetchProduct();
  }, [id, getProduct]);

  console.log(product);

  const handleAddToCart = () => {
    if (!user) {
      toast.error("Please login to add products to cart", { id: "login" });
      return;
    } else {
      // // add to cart
      addToCart(product);
    }
  };
  if (!product) return <div className="error">Product not found</div>;

  return (
    <div className="product-detail-container">
      <div className="product-detail">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="price text-red-300">Price: ${product.price}</p>
          <p className="description">Ingredients: {product.description}</p>
          <button onClick={handleAddToCart}>
            <ShoppingCart size={22} className="mr-2" />
            Add to cart
          </button>{" "}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
