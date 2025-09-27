import React, { useEffect } from "react";
import {
  FaExpeditedssl,
  FaHeadphones,
  FaHelicopter,
  FaOutdent,
  FaPowerOff,
  FaSignOutAlt,
  FaUser,
} from "react-icons/fa";
import {
  IoIosSettings,
  IoMdArrowBack,
  IoMdArrowDropright,
  IoMdHelp,
  IoMdHelpBuoy,
  IoMdHelpCircle,
  IoMdHelpCircleOutline,
  IoMdReturnLeft,
  IoMdReturnRight,
  IoMdSettings,
} from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthcontextProvider";
import { axiosInstanceWC } from "../../service/Axios";
import { toast } from "react-toastify";
export default function Profile() {
  const navigate = useNavigate();
  const { user } = useAuth();
  console.log(user);
  console.log(user?.profilePic);

  useEffect(() => {
    console.log(user);

    if (!user) {
      // <useNavigate to={"/"}/>
      navigate("/signin");
    }
  }, []);

  const LogoutHande = async () => {
    try {
      await axiosInstanceWC.get("/user/logout");
      navigate("/signin");
      toast.success("logout successfully");
    } catch (error) {
      toast.success("error logout");
    }
  };

  return (
    <div className="flex flex-col gap-2 items-center justify-center px-3">
      <div className="rounded-full overflow-hidden  flex  items-center justify-center text-white font-bold mt-10 bg-gray-200 w-24 h-24 p-2">
        <img src={user?.profilePic} className="w-full scale-120" alt="" />
      </div>

     

      <span className="text-2xl ">{user?.userName}</span>

      <div className="flex flex-col w-full gap-3 mt-4 text-2xl">
        <Link
          to={"/profile/edit"}
          className="flex !w-full p-2 bg-gray-100 rounded-2xl items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2">
            <FaUser />
            <span className="text-">Edit profile</span>
          </div>
          <IoMdArrowDropright />
        </Link>
        <Link
          to={"/profile/setting"}
          className="flex !w-full p-2 bg-gray-100 rounded-2xl items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2">
            <IoIosSettings />
            <span>Setting</span>
          </div>
          <IoMdArrowDropright />
        </Link>
        <Link
          to={"/profile/support"}
          className="flex !w-full p-2 bg-gray-100 rounded-2xl items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2">
            <IoMdHelpCircleOutline />
            <span>Support</span>
          </div>
          <IoMdArrowDropright />
        </Link>
        <button
          onClick={LogoutHande}
          to={"/signin/verificationOTP"}
          className="btn_signin mt-10 flex items-center justify-center gap-5"
        >
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </div>
  );
}
