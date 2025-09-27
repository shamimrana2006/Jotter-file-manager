import React, { useEffect, useRef, useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaFilePdf, FaFolder, FaImage } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { axiosInstanceWC } from "../../service/Axios";
import { toast } from "react-toastify";

export default function Images() {
  const navigate = useNavigate();
  const [clickedID, setClickedID] = useState(null);
  const [files, setImaged] = useState("");
  const [newName, setNewName] = useState("");
  const [inputShow, setInputShow] = useState(false);
  const [popUPBox, setPopUPBox] = useState(false);
  const menuRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [showPopUp, setShowPopup] = useState(false);
  const [reload, setReload] = useState(false);
  const [infoShow, setInfoShow] = useState(false);
  const [keyword, setKeyword] = useState("");
  // const [Files, setFiles] = useState("");

  useEffect(() => {
    axiosInstanceWC
      .post(`/list/${encodeURIComponent("image")}`)
      .then((data) => {
        setLoading(false);
        setImaged(data?.data?.files);
      });
  }, [reload]);

  useEffect(() => {
    axiosInstanceWC
      .post("/search", { keyword, mimeType: "image" })
      .then((data) => {
        console.log();
        setImaged(data?.data?.payload);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [keyword]);

  const Uploadfiles = async (e) => {
    try {
      const Files = e.target.files[0];

      let fromDATAS = new FormData();
      fromDATAS.append("files", Files);

      if (Files) {
        await axiosInstanceWC.post("/upload/root", fromDATAS);
        toast("image uploaded");
        setReload(!reload);
      }
      // toast.success("User elements changed");
    } catch (error) {
      console.log(error);
      toast.warning(error?.response?.data?.message || "uploading problem");
    }
  };

  // const handleChange = (e) => {
  //   const file = e.target.files[0];
  //   setFiles(file);
  // };

  const addFavorite = async () => {
    try {
      await axiosInstanceWC.post(`/favorite/${clickedID}`, { newName: "" });
      toast.success("favorite set");
      setShowPopup(false);
    } catch (error) {
      toast.warning("Favorite set unsuccessful");
    }
  };
  const deleteFile = async () => {
    try {
      await axiosInstanceWC.delete(`/fileDelete/${clickedID}`);
      toast.success("file deleted");
      setPopUPBox(false);
      setReload(!reload);
    } catch (error) {
      toast.warning("delete unsuccessful");
    }
  };
  const DuplicateFile = async () => {
    try {
      await axiosInstanceWC.post(`/duplicate/${clickedID}`);
      toast.success("file duplicated successful");
      setShowPopup(false);
      setReload(!reload);
    } catch (error) {
      toast.warning("duplicated unsuccessful");
    }
  };

  const renamefileName = async () => {
    try {
      await axiosInstanceWC.patch(`/rename/${clickedID}`, { newName });
      toast.success("rename file successful");
      setReload(!reload);
      setInputShow(false);
    } catch (error) {
      toast.warning("rename file unsuccessful");
      console.log(error);
    }
  };

  if (loading) {
    return <>Loading...</>;
  }

  console.log(clickedID);

  return (
    <div className="px-2 relative">
      <div className="fixed bottom-10 bg-white rounded-full p-4 border border-gray-200 w-12 h-12 flex items-center justify-center  z-50 right-7 ">
        <input
          type="file"
          onChange={Uploadfiles}
          id="inputFile"
          className="hidden"
          accept="image/*"
        />
        <label htmlFor="inputFile"> +</label>
      </div>
      <div className=" flex bg-white sticky top-0  z-50 justify-between py-3 pt-5  w-full ">
        <IoIosArrowBack
          onClick={() => {
            navigate("/");
          }}
          className=" text-3xl "
        />
        <span className="text-2xl font-bold">Images</span>
        <div></div>
      </div>
      {/* Search bar */}
      <div class="w-full max-w-sm min-w-[200px]">
        <div class="relative flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="absolute w-5 h-5 top-2.5 left-2.5 text-slate-600"
          >
            <path
              fill-rule="evenodd"
              d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z"
              clip-rule="evenodd"
            />
          </svg>

          <input
            onChange={(e) => {
              setKeyword(e.target.value);
            }}
            class="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md pl-10 pr-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
            placeholder="Search here"
          />
        </div>
      </div>

      {/*  folders showing */}
      {files.length > 0 ? (
        files.map((item) => (
          <div
            key={item.id}
            className="flex w-full mt-2 justify-between items-center relative"
          >
            <Link
              to={{ pathname: "/imageViewer" }}
              state={item}
              className="flex gap-2  items-center"
            >
              {item.mimeType.includes("image") ? (
                <FaImage className="text-2xl text-green-500" />
              ) : item.mimeType.includes("folder") ? (
                <FaFolder className="text-2xl text-yellow-400" />
              ) : item.mimeType.includes("pdf") ? (
                <FaFilePdf className="text-2xl text-red-700" />
              ) : (
                ""
              )}
              <div>
                <div className="break-all">{item.fileName}</div>
                <div className="text-sm font-thin">{item.modifyAT}</div>
              </div>
            </Link>

            {/* 3 dot button + popup */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => {
                  setShowPopup(true);
                  setClickedID(item._id);
                  setNewName(item.fileName);
                }}
                className="p-2 rounded-full hover:bg-gray-200"
              >
                <BsThreeDotsVertical />
              </button>
            </div>
          </div>
        ))
      ) : (
        <div className="w-full flex flex-col gap-4 items-center justify-center h-[80vh] bgred-500">
          <FaFolder className="text-yellow-300 text-8xl" />
          <span>No file</span>
        </div>
      )}

      <div
        onClick={() => {
          setShowPopup(false);
        }}
        className={`w-screen bg-black/40 z-50 h-screen fixed top-0 left-0 ${
          !showPopUp ? "hidden" : "flex"
        } items-center justify-center`}
      ></div>
      <div
        className={`bg-gray-200 fixed z-50 min-w-32 cursor-pointer p-2 rounded-2xl ${
          !showPopUp ? "hidden" : "flex"
        } flex-col top-[40%] left-[40%] gap-3`}
      >
        <span onClick={addFavorite} className="p-1 bg-gray-50 rounded-md">
          Favorite
        </span>
        <span
          onClick={async () => {
            console.log(
              files.filter((item) => item._id == clickedID)[0].fileURL
            );

            await navigator.clipboard.writeText(
              files.filter((item) => item._id == clickedID)[0].fileURL
            );
            toast.success("clipboard added");
          }}
          className="p-1 bg-gray-50 rounded-md"
        >
          copy
        </span>
        <span
          onClick={async () => {
            console.log(
              files.filter((item) => item._id == clickedID)[0].fileURL
            );

            await navigator.share({
              title: files.filter((item) => item._id == clickedID)[0].fileName,
              url: files.filter((item) => item._id == clickedID)[0].fileURL,
            });
            toast.success("clipboard added");
          }}
          className="p-1 bg-gray-50 rounded-md"
        >
          Share
        </span>
        <span
          onClick={() => {
            setInputShow(true);
            setShowPopup(false);
          }}
          className="p-1 bg-gray-50 rounded-md"
        >
          Rename
        </span>
        <span
          onClick={() => {
            DuplicateFile();
          }}
          className="p-1 bg-gray-50 rounded-md"
        >
          Duplicate
        </span>

        <span
          onClick={() => {
            setPopUPBox(true);
            setShowPopup(false);
          }}
          className="p-1 bg-gray-50 rounded-md"
        >
          Delete
        </span>

        <span
          onClick={() => {
            setInfoShow(true);
            setShowPopup(false);
          }}
          className="p-1 bg-gray-50 rounded-md"
        >
          info
        </span>
      </div>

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

      <div
        className={` shadow-2xl mx-auto w-full flex items-center flex-col gap-5 justify-center absolute top-[40%] p-5 bg-gray-100 rounded-md  ${
          infoShow ? "" : "hidden"
        }`}
      >
        <h1 className="text-center">Info</h1>
        <div className="flex flex-col gap-2">
          <span>
            Name: {files.filter((item) => item._id == clickedID)[0]?.fileName}
          </span>
          <span>
            file size:{" "}
            {(
              Number(files.filter((item) => item._id == clickedID)[0]?.size) /
              1024 /
              1204
            ).toFixed(2)}{" "}
            MB
          </span>
          <span>
            Create at:{" "}
            {files.filter((item) => item._id == clickedID)[0]?.createdAt}
          </span>
          <span>
            Owner: {files.filter((item) => item._id == clickedID)[0]?.userEmail}
          </span>
          <span>
            ID: {files.filter((item) => item._id == clickedID)[0]?._id}
          </span>
          <span className="justify w-64  break-all text-sm">
            path: {files.filter((item) => item._id == clickedID)[0]?.path}
          </span>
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
