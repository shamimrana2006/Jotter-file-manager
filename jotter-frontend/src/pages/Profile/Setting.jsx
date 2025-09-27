import React, { useState } from "react";
import {
  FaHeadphones,
  FaHelicopter,
  FaInfoCircle,
  FaLock,
  FaQuestion,
  FaUnlockAlt,
  FaUser,
} from "react-icons/fa";
import {
  IoIosArrowBack,
  IoIosSettings,
  IoMdArrowBack,
  IoMdArrowDropright,
  IoMdHelp,
  IoMdHelpBuoy,
  IoMdHelpCircle,
  IoMdHelpCircleOutline,
  IoMdLock,
  IoMdSettings,
  IoMdWarning,
} from "react-icons/io";
import { MdAutoDelete, MdDelete } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { axiosInstanceWC } from "../../service/Axios";
import { toast } from "react-toastify";

export default function Setting() {
  const navigate = useNavigate();
  const [delteFolderPOpupShow, setdelteFolderPOpupShow] = useState(false);

  const DeleteAccount = async () => {
    toast.promise(
      async () => {
        await axiosInstanceWC.delete(`/accountDelete`);
        setdelteFolderPOpupShow(false);
        navigate("/signin");
      },
      {
        pending: "Delete Account ..",
        success: () => {
          return "Account Delete successfully";
        },
        error: {
          render({ data }) {
            console.log(data);
            return data?.response?.data?.message || "Something went wrong";
          },
        },
      }
    );
  };
  return (
    <div className="flex flex-col gap-2 items-center justify-center px-3">
      <IoIosArrowBack
        onClick={() => {
          navigate("/profile");
        }}
        className="fixed text-3xl left-5 top-10"
      />
      <h1 className="text-center mt-10 text-2xl">Settings</h1>

      <div className="flex flex-col w-full gap-3 mt-4 text-2xl">
        <Link
          to={"/profile/ChangePassword"}
          className="flex !w-full p-2 bg-gray-100 rounded-2xl items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2">
            <IoMdLock />
            <span className="text-">Change Password</span>
          </div>
          <IoMdArrowDropright />
        </Link>
        <Link
          to={"/profile/Terms"}
          className="flex !w-full p-2 bg-gray-100 rounded-2xl items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2">
            <FaQuestion />
            <span>Terms & Conditions</span>
          </div>
          <IoMdArrowDropright />
        </Link>
        <Link
          to={"/profile/privacy"}
          className="flex !w-full p-2 bg-gray-100 rounded-2xl items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2">
            <IoMdWarning />
            <span>Privacy Policy</span>
          </div>
          <IoMdArrowDropright />
        </Link>
        <Link
          to={"/profile/about"}
          className="flex !w-full p-2 bg-gray-100 rounded-2xl items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2">
            <FaInfoCircle />
            <span>About us</span>
          </div>
          <IoMdArrowDropright />
        </Link>

        <button
          onClick={() => {
            setdelteFolderPOpupShow(true);
          }}
          className="btn_sm gap-3 mt-20 bg-red-200 rounded-full flex items-center justify-center p-4"
        >
          <MdDelete className="text-3xl" />
          <span>Delete Account</span>
        </button>
      </div>
      <div
        className={` shadow-2xl mx-auto w-full flex items-center  fixed top-30 left-0  flex-col gap-5 justify-center  p-5 bg-gray-100 rounded-md  ${
          delteFolderPOpupShow ? "" : "hidden"
        }`}
      >
        <MdAutoDelete className="text-red-500 text-4xl" />
        <h1 className="text-center">
          Are you sure for delete this Account permanently
        </h1>
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => {
              setdelteFolderPOpupShow(false);
            }}
            className="rounded-md bg-gray-400 p-3 text-white"
          >
            No
          </button>
          <button
            onClick={DeleteAccount}
            className="rounded-md bg-red-400 p-3 text-white"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
