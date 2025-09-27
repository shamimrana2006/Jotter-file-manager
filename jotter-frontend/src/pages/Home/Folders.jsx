import React, { useEffect, useRef, useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaFolder } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { axiosInstanceWC } from "../../service/Axios";
import { toast } from "react-toastify";
import { FaDeleteLeft } from "react-icons/fa6";
import { MdAutoDelete, MdDelete } from "react-icons/md";

export default function Folders() {
  const navigate = useNavigate();
  const [files, setImaged] = useState("");
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState("");
  const [openMenuId, setOpenMenuId] = useState(null);
  const [reload, setReload] = useState(true);
  const menuRef = useRef(null);
  const [clickedID, setClickedID] = useState(null);
  const [newName, setNewName] = useState("");
  const [FolderCreatePopShow, setFolderCreatePopShow] = useState(false);
  const [delteFolderPOpupShow, setdelteFolderPOpupShow] = useState(false);

  const toggleMenu = (id) => {
    setOpenMenuId(openMenuId === id ? null : id);
  };
  useEffect(() => {
    axiosInstanceWC
      .get("/allFOlders")
      .then((data) => {
        setImaged(data?.data?.Folders);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [keyword, reload]);

  const CreateFolder = async () => {
    try {
      await axiosInstanceWC.post("/folderCreate", { folderName: newName });
      toast.success(`${newName} folder is created`);
      setFolderCreatePopShow(false);
      setReload(!reload);
    } catch (error) {
      toast.warning("something went wrong");
    }
  };

  const DeleteFolder = async () => {
    toast.promise(
      async () => {
        await axiosInstanceWC.delete(`/folderDelete/${clickedID}`);
        setdelteFolderPOpupShow(false);
        setReload(!reload);
      },
      {
        pending: "Delete folder",
        success: () => {
          return "Folder Delete successfully";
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
    <div className="px-2 relative">
      <div
        onClick={() => {
          setFolderCreatePopShow(true);
        }}
        className="fixed bottom-10 bg-white rounded-full p-4 border border-gray-200 w-12 h-12 flex items-center justify-center  z-50 right-7 "
      >
        <label htmlFor=""> +</label>
      </div>
      <div className=" flex bg-white sticky top-0  z-50 justify-between py-3 pt-5  w-full ">
        <IoIosArrowBack
          onClick={() => {
            navigate("/");
          }}
          className=" text-3xl "
        />
        <span className="text-2xl font-bold">Folders</span>
        <div></div>
      </div>

      {/*  folders showing */}

      {files.length > 0 ? (
        files.map((item) => (
          <div
            key={item.id}
            className="flex w-full mt-2 justify-between items-center relative"
          >
            <Link
              to={{ pathname: `/folder/${item.folderName}` }}
              state={item}
              className="flex gap-2  items-center"
            >
              <FaFolder className="text-4xl text-yellow-400" />
              <div>
                <div className="break-all">{item.folderName}</div>
                <div className="text-sm font-thin">{item.modifyAT}</div>
              </div>
            </Link>

            {/* 3 dot button + popup */}
            {item.folderName == "root" ? (
              ""
            ) : (
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => {
                    setdelteFolderPOpupShow(true);
                    setClickedID(item._id);
                    setNewName(item.fileName);
                  }}
                  className="p-2 rounded-full hover:bg-gray-200"
                >
                  {/* <BsThreeDotsVertical /> */}
                  <MdDelete className="text-orange-500 text-2xl" />
                </button>
              </div>
            )}
          </div>
        ))
      ) : (
        <div className="w-full flex flex-col gap-4 items-center justify-center h-[80vh] bgred-500">
          <FaFolder className="text-yellow-300 text-8xl" />
          <span>No file</span>
        </div>
      )}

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
      {/* delete folder*/}
      <div
        className={` shadow-2xl mx-auto w-full flex items-center  fixed top-30 left-0  flex-col gap-5 justify-center  p-5 bg-gray-100 rounded-md  ${
          delteFolderPOpupShow ? "" : "hidden"
        }`}
      >
        <MdAutoDelete className="text-red-500 text-4xl" />
        <h1 className="text-center">Are you sure for delete this folder</h1>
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
            onClick={DeleteFolder}
            className="rounded-md bg-red-400 p-3 text-white"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
