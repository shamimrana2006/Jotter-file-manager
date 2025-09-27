import { FaCamera, FaPencilAlt } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthcontextProvider";
import { useEffect, useState } from "react";
import { axiosInstanceWC } from "../../service/Axios";
import { toast } from "react-toastify";

export default function EditProfile() {
  const navigate = useNavigate();
  const { user, setUser } = useAuth();
  const [userName, setUserName] = useState(null);
  const [preview, setPreview] = useState("");
  const [profilePhoto, setProfilePhoto] = useState("");

  useEffect(() => {
    setUserName(user.userName);
  }, []);

  const changeUsernameHandler = async () => {
    try {
  

      let fromDATAS = new FormData();
      fromDATAS.append("profile", profilePhoto);
      if (profilePhoto) {
        await axiosInstanceWC.post("/fileM", fromDATAS);
        toast("changed profile photo");
        // navigate("/profile");
      }
      if (!(userName == user?.userName)) {
        await axiosInstanceWC.post("/user/changeUsername", { userName });
        toast("changed username");
        navigate("/profile");
      }
      // toast.success("User elements changed");
    } catch (error) {
      console.log(error);
      toast.warning(
        error?.response?.data?.message || "username changing problems"
      );
    }
  };

  const handleChange = (e) => {
    const file = e.target.files[0];
    setProfilePhoto(file);
    setPreview(URL.createObjectURL(file));
  };

  return (
    <div className="relative w-full px-5">
      <input
        onChange={handleChange}
        type="file"
        accept="image/*"
        className="hidden"
        id="profilePIC"
        name="profilePIC"
      />

      <IoIosArrowBack
        className=" fixed text-2xl"
        onClick={() => {
          navigate("/profile");
        }}
      />

      <h1 className="text-center mt-10 text-2xl">Edit Your Profile</h1>
      <div className="flex relative w-full justify-center items-center mt-15">
        <div className="rounded-full  flex items-center justify-center relative text-white font-bold mt-10 bg-gray-500 w-24 h-24 p-1">
          <div className="rounded-full w-full h-full  overflow-hidden">
            <img src={preview ? preview : user?.profilePic} alt="" />
          </div>
          <label
            htmlFor="profilePIC"
            className="p-2 border  border-gray-200 flex items-center justify-center absolute z-50 -bottom-3 right-0 bg-gray-100 rounded-full text-black "
          >
            <FaCamera className="" />
          </label>
        </div>
      </div>

      <div className="flex flex-col gap-4 items-center mt-20 justify-between h-[30vh]">
        {/* email */}
        <div class="w-full max-w-sm min-w-[200px]">
          <div class="relative">
            <input
              name="userName"
              onChange={(e) => {
                // console.log(e.target.value);
                setUserName(e.target.value);
              }}
              type="text"
              placeholder=" "
              class="peer w-full bg-transparent placeholder-transparent text-slate-700 text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 focus:shadow"
              id="UserName"
              defaultValue={user?.userName}
            />
            <label
              for="UserName"
              class="absolute cursor-text bg-white px-1 left-2.5 top-2.5 text-slate-400 text-sm transition-all transform origin-left
      peer-focus:-top-2 peer-focus:text-xs peer-focus:scale-90
      peer-[&:not(:placeholder-shown)]:-top-2 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:scale-90"
            >
              UserName
            </label>
          </div>
          <button
            onClick={() => {
              changeUsernameHandler();
            }}
            className={`btn_signin mt-5`}
          >
            Save and change
          </button>
        </div>
      </div>
    </div>
  );
}
