import React, { createContext, useContext, useEffect, useState } from "react";
import { Bounce, ToastContainer } from "react-toastify";
import { axiosInstanceWC } from "../service/Axios";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

const AuthContext = createContext();

export default function AuthcontextProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    axiosInstanceWC
      .get("/user/isLogged")
      .then((user) => {
        setUser(user?.data?.payload);
      })
      .catch(() => {
        setUser(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [location.pathname]);

  useEffect(() => {
    if (!loading && !user) {
      if (!location.pathname.includes("signin")) {
        navigate("/signin");
      }
    }
  }, [loading, user, navigate]);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}

      <ToastContainer
        position="top-right"
        autoClose={500}
        hideProgressBar
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover={false}
        theme="light"
        transition={Bounce}
      />
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
