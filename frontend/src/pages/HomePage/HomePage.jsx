import { useEffect } from "react";
import "./HomePage.css";
import { useProductStore } from "../../stores/useProductStore";
import FeaturedProducts from "../../components/FeaturedProducts/FeaturedProducts";

const HomePage = () => {
  const { getFeaturedProducts, products, isLoading } = useProductStore();

  useEffect(() => {
    getFeaturedProducts();
  }, [getFeaturedProducts]);
  return (
    <>
      <div className="homepage">
        <div className="homepage-content">
          <h2>Order your favorite food here.</h2>
          <p>
            Our mission is to satisfy your cravings and elevate your dining
            experience, one delicious meal at a time.
          </p>
          <button>View Menu</button>
        </div>
      </div>

      <section>
        <h2 className="text-center text-red-500">What Do We Offer</h2>
        <div className="grid-container">
          <div className="image-section">
            <img src="2.jpg" alt="Sample Image" className="centered-image" />
          </div>
          <div className="text-section">
            <h2>Happy Hour</h2>
            <p>50% on all orders</p>
            <p>Monday to Thursday</p>
            <p>3pm-6pm</p>
          </div>
        </div>
        <div className="grid-container">
          <div className="text-section">
            <h2>Friday Night Live</h2>
            <p>Taylor Rees</p>
            <p>January 1st, 2035</p>
            <p>8pm</p>
          </div>
          <div className="image-section">
            <img src="3.jpg" alt="Sample Image" className="centered-image" />
          </div>
        </div>
      </section>

      {!isLoading && products.length > 0 && (
        <FeaturedProducts featuredProducts={products} />
      )}
    </>
  );
};

export default HomePage;
