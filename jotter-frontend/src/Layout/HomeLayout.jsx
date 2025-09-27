import React, { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import Logo1 from "../assets/logo.png";
import Navbar from "../Components/Navbar";
import { useAuth } from "../context/AuthcontextProvider";

export default function HomeLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  return (
    <>
      <div>
        {location.pathname === "/" ? <Navbar /> : ""}

        <div className="!h-[90vh] overflow-auto">
          <Outlet />
        </div>
      </div>
    </>
  );
}
