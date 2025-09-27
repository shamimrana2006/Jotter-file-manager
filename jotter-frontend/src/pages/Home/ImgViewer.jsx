import React, { useEffect, useState } from "react";
import img from "../../assets/image.png";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaLink, FaRecycle, FaShare, FaShareAlt } from "react-icons/fa";
import {
  IoMdEasel,
  IoMdRemoveCircle,
  IoMdShare,
  IoMdShareAlt,
  IoMdStarOutline,
} from "react-icons/io";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { axiosInstanceWC } from "../../service/Axios";
import { IoStar } from "react-icons/io5";
export default function ImgViewer() {
  const location = useLocation();
  const [showmenu, setshowmenu] = useState(false);
  const { fileURL, fileName, size, createdAt, _id, userEmail, favorite } =
    location.state;
  const [clickedID, setClickedID] = useState(null);
  const [favoriteST, setFAvoriteST] = useState(favorite);
  const [files, setImaged] = useState("");
  const [inputShow, setInputShow] = useState(false);
  const [showPopUp, setShowPopup] = useState(false);
  const [infoShow, setInfoShow] = useState(false);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(true);
  const [reload, setReload] = useState(false);
  const [popUPBox, setPopUPBox] = useState(false);

  const navigate = useNavigate();
  const addFavorite = async () => {
    try {
      await axiosInstanceWC.post(`/favorite/${_id}`, { newName: "" });
      toast.success("favorite set");
      setShowPopup(false);
    } catch (error) {
      toast.warning("Favorite set unsuccessful");
    }
  };
  const deleteFile = async () => {
    try {
      await axiosInstanceWC.delete(`/fileDelete/${_id}`);
      toast.success("file deleted");
      setPopUPBox(false);
      setReload(!reload);
      navigate("/images");
    } catch (error) {
      toast.warning("delete unsuccessful");
    }
  };
  const renamefileName = async () => {
    try {
      await axiosInstanceWC.patch(`/rename/${_id}`, { newName });
      toast.success("rename file successful");
      setReload(!reload);
      setInputShow(false);
      setshowmenu(false);
    } catch (error) {
      toast.warning("rename file unsuccessful");
      console.log(error);
    }
  };
  return (
    <div>
      <div className="bg-[#cecece49] py-2 z-50 fixed top-0 left-0 w-full flex justify-end">
        <button
          onClick={() => {
            setshowmenu(!showmenu);
            setClickedID(_id);
            setNewName(fileName);
          }}
          className="p-2 rounded-full hover:bg-gray-200"
        >
          <BsThreeDotsVertical />
        </button>
        <div
          className={` bg-gray-200  p-2 rounded ${
            !showmenu ? "hidden" : ""
          } fixed top-5 right-5 flex gap-2 flex-col`}
        >
          <span
            onClick={async () => {
              console.log(fileURL);
              setshowmenu(false);

              await navigator.clipboard.writeText(fileURL);
              toast.success("clipboard added");
            }}
            className=""
          >
            copy
          </span>
          <span
            onClick={() => {
              setInputShow(true);
              setShowPopup(false);
            }}
            className=""
          >
            Rename
          </span>
          <span
            onClick={() => {
              setInfoShow(true);
              setShowPopup(false);
            }}
            className=""
          >
            info
          </span>
        </div>
      </div>
      <div className="flex h-screen w-screen items-center justify-center">
        <img src={fileURL} className=" " alt="" />
      </div>
      <div className="flex fixed bottom-0 left-0 w-screen justify-around">
        <div
          onClick={async () => {
            await navigator.share({
              title: fileName,
              url: fileURL,
            });
            toast.success("clipboard added");
          }}
          className="flex flex-col items-center justify-center gap-2"
        >
          <IoMdShare className="text-2xl" />
          <span>Share</span>
        </div>
        <div
          onClick={() => {
            addFavorite();
            setFAvoriteST(true);
          }}
          className="flex flex-col items-center justify-center gap-2"
        >
          {favoriteST ? <IoStar /> : <IoMdStarOutline className="text-2xl" />}
          <span>Favorite</span>
        </div>
        <div
          onClick={() => {
            setPopUPBox(true);
            setShowPopup(false);
          }}
          className="flex flex-col items-center justify-center gap-2"
        >
          <RiDeleteBin6Line className="text-2xl" />
          <span>Delete</span>
        </div>
      </div>
      {/* //reanme */}
      <div
        className={` shadow-2xl mx-auto w-full flex items-center flex-col gap-5 justify-center absolute top-[40%] p-5 bg-gray-100 rounded-md  ${
          inputShow ? "" : "hidden"
        }`}
      >
        <input
          type="text"
          onChange={(e) => {
            setNewName(e.target.value);
          }}
          className={`outline-none w-full border rounded-md p-1 `}
          defaultValue={newName}
          placeholder="enter your new name"
        />
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => {
              setInputShow(false);
            }}
            className="rounded-md bg-gray-400 p-3 text-white"
          >
            Close
          </button>
          <button
            onClick={renamefileName}
            className="rounded-md bg-gray-400 p-3 text-white"
          >
            save
          </button>
        </div>
      </div>
      {/* //delete */}
      <div
        className={` shadow-2xl mx-auto w-full flex items-center flex-col gap-5 justify-center absolute top-[40%] p-5 bg-gray-100 rounded-md  ${
          popUPBox ? "" : "hidden"
        }`}
      >
        <h1 className="text-center">Are you sure for delete</h1>
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => {
              setPopUPBox(false);
            }}
            className="rounded-md bg-gray-400 p-3 text-white"
          >
            Close
          </button>
          <button
            onClick={deleteFile}
            className="rounded-md bg-red-400 p-3 text-white"
          >
            Delete
          </button>
        </div>
      </div>
      {/* //info */}
      <div
        className={` shadow-2xl mx-auto w-full flex items-center flex-col gap-5 justify-center absolute top-[40%] p-5 bg-gray-100 rounded-md  ${
          infoShow ? "" : "hidden"
        }`}
      >
        <h1 className="text-center">Info</h1>
        <div className="flex flex-col gap-2">
          <span>Name: {fileName}</span>
          <span>file size: {(Number(size) / 1024 / 1204).toFixed(2)} MB</span>
          <span>Create at: {createdAt}</span>
          <span>Owner: {userEmail}</span>
          <span>ID: {_id}</span>
        </div>
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => {
              setInfoShow(false);
            }}
            className="rounded-md bg-gray-400 p-1 text-sm text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
