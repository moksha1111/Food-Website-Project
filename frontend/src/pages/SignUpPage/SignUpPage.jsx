import { useState } from "react";
import { Link } from "react-router-dom";
import { UserPlus, Mail, Lock, User, ArrowRight, Loader } from "lucide-react";
import { motion } from "framer-motion";

import "./SignUpPage.css";
import { useUserStore } from "../../stores/useUserStore";

const SignUpPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const { signup, loading } = useUserStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    signup(formData);
  };

  return (
    <div className="signupPage">
      <motion.div
        className="sm:mx-auto sm:w-full sm:max-w-md"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="signUpPageHeader">Create your account</h2>
      </motion.div>

      <motion.div
        className="mt-8 sm:mx-auto sm:w-full sm:max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="signupForm">
          <form onSubmit={handleSubmit} className="form">
            <div>
              <label htmlFor="name">Full name</label>
              <div className="nameField">
                <div className="iconContainer">
                  <User className="icon h-5 w-5"></User>
                </div>
                <input
                  id="name"
                  type="text"
                  placeholder="John Alex"
                  value={formData.name}
                  className=""
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                  }}
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="email">Email address</label>
              <div className="nameField">
                <div className="iconContainer">
                  <Mail className="icon h-5 w-5"></Mail>
                </div>
                <input
                  id="email"
                  type="email"
                  placeholder="email@example.com"
                  value={formData.email}
                  className=""
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                  }}
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="password">Password</label>
              <div className="nameField">
                <div className="iconContainer">
                  <Lock className="icon  h-5 w-5"></Lock>
                </div>
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  className=""
                  onChange={(e) => {
                    setFormData({ ...formData, password: e.target.value });
                  }}
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="confirmPassword">Confirm password</label>
              <div className="nameField">
                <div className="iconContainer">
                  <Lock className="icon h-5 w-5"></Lock>
                </div>
                <input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  className=""
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    });
                  }}
                  required
                />
              </div>
            </div>

            <button type="submit" className="" disabled={loading}>
              {loading ? (
                <>
                  <Loader
                    className="mr-2 h-5 w-5 animate-spin"
                    aria-hidden="true"
                  />
                  Loading...
                </>
              ) : (
                <>
                  <UserPlus className="mr-2 h-5 w-5" aria-hidden="true" />
                  Sign up
                </>
              )}
            </button>
          </form>

          <p className="haveAnAccount">
            Already have an account?{" "}
            <Link to="/login" className="link">
              Login here <ArrowRight className="icon" />
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default SignUpPage;
