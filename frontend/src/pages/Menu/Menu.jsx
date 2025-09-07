import React from "react";
import "./Menu.css";
import CategoryItem from "../../components/MenuItem/MenuItem";

const categories = [
  { href: "/burgers", name: "Burgers", imageUrl: "/burgers.jpg" },
  { href: "/pizza", name: "Pizza", imageUrl: "/pizza.jpg" },
  { href: "/pasta", name: "Pasta", imageUrl: "/pasta.jpg" },
  { href: "/salad", name: "Salad", imageUrl: "/salad.jpg" },
  { href: "/drinks", name: "Drinks", imageUrl: "/drinks.jpg" },
  { href: "/desserts", name: "Desserts", imageUrl: "/desserts.jpg" },
];

const Menu = () => {
  return (
    <>
      <div className="menu-container">
        <div className="menu-content">
          <h1>Explore Our Menu</h1>
          <p className="paragraph">Taste you will never forget</p>
          <div className="category">
            {categories.map((category) => {
              return <CategoryItem category={category} key={category.name} />;
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Menu;
