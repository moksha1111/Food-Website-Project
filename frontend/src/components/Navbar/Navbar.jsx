import { ShoppingCart, UserPlus, LogIn, LogOut, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import { useUserStore } from "../../stores/useUserStore";
import { useCartStore } from "../../stores/useCartStore";

const Navbar = () => {
  const { user, logout } = useUserStore();
  const { cart } = useCartStore();

  const isAdmin = user?.role === "admin";

  return (
    <header>
      <div className="container">
        <div className="content">
          <Link className="name" to="/">
            Food Station
          </Link>
          <nav className="links">
            <Link to="/">Home</Link>
            <Link to="/menu">Menu</Link>
            <Link>Contact us</Link>
          </nav>
          <nav className="auth">
            {user && (
              <Link
                to={"/cart"}
                className="relative group text-gray-300 hover:text-red-400 transition duration-300 
							ease-in-out"
              >
                <ShoppingCart
                  className="inline-block mr-1 group-hover:text-red-400"
                  size={20}
                />
                <span className="hidden sm:inline">Cart</span>
                {cart.length > 0 && (
                  <span
                    className="cartLength absolute -top-1 -left-1 bg-red-500 text-white rounded-full px-2 py-0.5 
									text-xs group-hover:bg-red-400 transition duration-300 ease-in-out"
                  >
                    {cart.length}
                  </span>
                )}
              </Link>
            )}
            {isAdmin && (
              <Link to={"/secret-dashboard"} className="dashboard">
                <Lock className="icon" size={18} />
                <span>Dashboard</span>
              </Link>
            )}
            {user ? (
              <button className="logout" onClick={logout}>
                <LogOut className="icon" size={18} />
                <span>Log Out</span>
              </button>
            ) : (
              <>
                <Link to={"/signup"} className="signup">
                  <UserPlus className="icon" size={18} />
                  Sign Up
                </Link>
                <Link to={"/login"} className="login">
                  <LogIn className="icon" size={18} />
                  Login
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
