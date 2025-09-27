import {
  FaCalendar,
  FaEdit,
  FaFilePdf,
  FaHome,
  FaImage,
  FaPlus,
  FaStar,
  FaUserAlt,
} from "react-icons/fa";
import { IoMdCalendar } from "react-icons/io";
import { NavLink, useNavigate } from "react-router-dom";
import { RxCross1 } from "react-icons/rx";
import { useState } from "react";
import { RiImageAddFill } from "react-icons/ri";
import { MdOutlineCreateNewFolder } from "react-icons/md";
import { axiosInstanceWC } from "../service/Axios";
import { toast } from "react-toastify";
export default function Navbar() {
  const navigate = useNavigate();
  const [plusmenu, setplusmeneu] = useState(false);
  const [newName, setNewName] = useState("");
  const [FolderCreatePopShow, setFolderCreatePopShow] = useState(false);

  const Uploadfiles = async (e) => {
    try {
      const Files = e.target.files[0];

      let fromDATAS = new FormData();
      fromDATAS.append("files", Files);

      if (Files) {
        await axiosInstanceWC.post("/upload/root", fromDATAS);
        toast("uploaded");
        window.location.reload();
        // setReload(!reload)
      }
      // toast.success("User elements changed");
    } catch (error) {
      console.log(error);
      toast.warning(error?.response?.data?.message || "uploading problem");
    }
  };

  const CreateFolder = async () => {
    try {
      await axiosInstanceWC.post("/folderCreate", { folderName: newName });
      toast.success(`${newName} folder is created`);
      setFolderCreatePopShow(false);
    } catch (error) {
      toast.warning("something went wrong");
    }
  };
  return (
    <div className="fixed mb-1 bg-white pt-7 border-t border-gray-200 shadow bottom-0 left-0 w-screen z-50">
      <RxCross1
        onClick={() => {
          setplusmeneu(!plusmenu);
        }}
        className={`p-3 -top-6 text-5xl bg-white left-[46%] absolute border rounded-full ${
          plusmenu ? "" : "rotate-45"
        } flex items-center justify-center`}
      />
      {/* menu */}
      {plusmenu ? (
        <div className="flex absolute bottom-30 left-30 gap-2 flex-col">
          <div className="flex w-[150px] flex-col  items-center justify-center grow gap-2">
            <input
              onChange={Uploadfiles}
              type="file"
              accept="image/*"
              id="imagee"
              className="hidden"
            />
            <input
              onChange={Uploadfiles}
              type="file"
              accept=".txt"
              id="notee"
              className="hidden"
            />
            <input
              onChange={Uploadfiles}
              type="file"
              accept=".pdf"
              id="pdff"
              className="hidden"
            />
            <label
              htmlFor="notee"
              className="flex w-full items-center gap-2 rounded grow bg-gray-100 p-2"
            >
              <FaEdit />
              <span>Add Note</span>
            </label>
            <label
              htmlFor="imagee"
              className="flex w-full items-center gap-2 rounded grow bg-gray-100 p-2"
            >
              <RiImageAddFill />
              <span>Import image</span>
            </label>
            <label
              htmlFor="pdff"
              className="flex w-full items-center gap-2 rounded grow bg-gray-100 p-2"
            >
              <FaFilePdf />
              <span>Add PDF</span>
            </label>
            <div
              onClick={() => {
                setFolderCreatePopShow(true);
              }}
              className="flex w-full items-center gap-2 rounded bg-gray-100 p-2"
            >
              <MdOutlineCreateNewFolder />
              <span>Create Folder</span>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
      <div className="flex justify-around">
        <NavLink
          to={"/"}
          className={"flex items-center justify-center flex-col"}
        >
          <FaHome className="text-2xl" />
          <span className="activeT">Home</span>
        </NavLink>
        <NavLink
          to={"/favorite"}
          className={"flex items-center justify-center flex-col"}
        >
          <FaStar className="text-2xl" />
          <span className="activeT">Favorite</span>
        </NavLink>
        <NavLink
          to={"/Calendar"}
          className={"flex items-center justify-center flex-col"}
        >
          <IoMdCalendar className="text-2xl" />
          <span className="activeT">Calendar</span>
        </NavLink>
        <NavLink
          to={"/Profile"}
          className={"flex items-center justify-center flex-col"}
        >
          <FaUserAlt className="text-2xl" />
          <span className="activeT">Profile</span>
        </NavLink>
      </div>
      {/* 000000000000 */}
      <div
        className={` shadow-2xl mx-auto w-full flex items-center  fixed top-30 left-0  flex-col gap-5 justify-center  p-5 bg-gray-100 rounded-md  ${
          FolderCreatePopShow ? "" : "hidden"
        }`}
      >
        <h1 className="text-center">New Folder name</h1>
        <input
          type="text"
          onChange={(e) => {
            setNewName(e.target.value);
          }}
          className={`outline-none w-full border rounded-md p-1 `}
          placeholder="enter your folder name"
        />
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => {
              setFolderCreatePopShow(false);
            }}
            className="rounded-md bg-gray-400 p-3 text-white"
          >
            Close
          </button>
          <button
            onClick={CreateFolder}
            className="rounded-md bg-gray-400 p-3 text-white"
          >
            save
          </button>
        </div>
      </div>
    </div>
  );
}
