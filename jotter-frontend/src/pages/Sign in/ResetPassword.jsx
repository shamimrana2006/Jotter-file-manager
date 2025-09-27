import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBeer, FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";
import { Button, IconButton } from "@material-tailwind/react";
import { toast } from "react-toastify";
import { axiosInstance } from "../../service/Axios";

export default function ResetPassword() {
  const [shoPassword, setShowPass] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);
      const data = Object.fromEntries(formData.entries());
      console.log(data);
      data.password == data.confirmPassword
        ? ""
        : toast.warning("not match confirm password");

      const email = localStorage.getItem("forgotPasswordEmail");
      const token = localStorage.getItem("token");
      const response = await axiosInstance.post("/user/newPassword", {
        email,
        token,
        password: data?.password,
      });
      toast.success("password changed");
      navigate("/signin");
    } catch (error) {
      toast.warning(error?.response?.data?.message);
      error?.response?.data?.message == "jwt expired"
        ? navigate("/signin/forgot")
        : "";
    }
  };
  return (
    <div className="flex !px-10 items-center w-full justify-center flex-col h-screen gap-20">
      <div className="">
        <h1 className="text-center  text-2xl font-bold mt-00">
          Reset Your Password?
        </h1>
        <h1 className="text-center text-sm mx-auto !mt-2 w-[80%]">
          Please enter your email to reset your password.
        </h1>
      </div>
      <div className="w-full">
        <form
          onSubmit={handleSubmit}
          className="w-full  items-center flex flex-col gap-3"
        >
          {/* Password */}
          <div class="w-full max-w-sm min-w-[200px]">
            <div class="relative ">
              <div
                onClick={() => {
                  setShowPass(!shoPassword);
                }}
                className="flex items-center  right-3 top-3 absolute"
              >
                {shoPassword ? <FaEye /> : <FaEyeSlash />}
              </div>

              <input
                required
                name="password"
                type={shoPassword ? "password" : "text"}
                placeholder=" "
                class="peer w-full bg-transparent placeholder-transparent text-slate-700 text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 focus:shadow"
                id="password"
              />
              <label
                for="password"
                class="absolute cursor-text bg-white px-1 left-2.5 top-2.5 text-slate-400 text-sm transition-all transform origin-left
                peer-focus:-top-2 peer-focus:text-xs peer-focus:scale-90
                peer-[&:not(:placeholder-shown)]:-top-2 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:scale-90"
              >
                New Password
              </label>
            </div>
          </div>
          {/* Confirm Password */}
          <div class="w-full max-w-sm min-w-[200px]">
            <div class="relative">
              <div
                onClick={() => {
                  setShowPass(!shoPassword);
                }}
                className="flex items-center  right-3 top-3 absolute"
              >
                {shoPassword ? <FaEye /> : <FaEyeSlash />}
              </div>
              <input
                required
                name="confirmPassword"
                type={shoPassword ? "password" : "text"}
                placeholder=" "
                class="peer w-full bg-transparent placeholder-transparent text-slate-700 text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 focus:shadow"
                id="Cpassword"
              />
              <label
                for="Cpassword"
                class="absolute cursor-text bg-white px-1 left-2.5 top-2.5 text-slate-400 text-sm transition-all transform origin-left
                peer-focus:-top-2 peer-focus:text-xs peer-focus:scale-90
                peer-[&:not(:placeholder-shown)]:-top-2 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:scale-90"
              >
                Confirm Password
              </label>
            </div>
            <button type="submit" className="btn_signin !mt-10">
              Reset Password
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
