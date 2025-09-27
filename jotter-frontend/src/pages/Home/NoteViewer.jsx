import React, { useEffect, useRef, useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaFilePdf, FaFolder, FaImage } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import pdfFile from "/Resume.pdf";
import { axiosInstanceWC } from "../../service/Axios";

export default function NoteViewer() {
  const param = useParams();
  console.log(param);
  const location = useLocation();
  const navigate = useNavigate();
  const [fileText, setFileText] = useState("");
  const [openMenuId, setOpenMenuId] = useState(null);
  const menuRef = useRef(null);
  const {
    fileURL,
    fileName,
    size,
    createdAt,
    _id,
    userEmail,
    Title,
    favorite,
  } = location.state;
  const toggleMenu = (id) => {
    setOpenMenuId(openMenuId === id ? null : id);
  };

  useEffect(() => {
    const fileUrl = fileURL;
    fetch(fileUrl)
      .then((res) => res.text())
      .then((data) => setFileText(data))
      .catch((err) => console.error("Error fetching file:", err));
  }, []);

  const fileUpdateTExt = async () => {
    try {
      axiosInstanceWC.post("/fileTExtUpdate", { content: fileText, id: _id });
    } catch (error) {
      ("");
    }
  };

  return (
    <div className="px-2 relative">
      <div className="fixed bottom-10 bg-white rounded-full p-4 border border-gray-200 w-12 h-12 flex items-center justify-center  z-50 right-7 ">
        <input type="file" id="inputFile" className="hidden" accept=".pdf" />
        <label htmlFor="inputFile"> +</label>
      </div>
      <div className=" flex bg-white sticky top-0  z-50 justify-between py-3 pt-5  w-full ">
        <div className="flex gap-1 items-center">
          {" "}
          <IoIosArrowBack
            onClick={() => {
              navigate("/notes");
            }}
            className=" text-3xl"
          />
          <span className="text-2xl  ">{fileName}</span>
        </div>
        <div></div>
      </div>

      {/*  folders showing */}
      <div>
        
        <input
          onChange={(e) => {
            axiosInstanceWC.post("/textFileTile", {
              title: e.target.value,
              id: _id,
            });
          }}
          type="text"
          placeholder="Title"
          autoFocus
          defaultValue={Title}
          className="w-full p-2 font-bold text-2xl outline-none"
        />
        <textarea
          name=""
          onChange={(e) => {
            setFileText(e.target.value);
            fileUpdateTExt();
          }}
          defaultValue={fileText}
          className="w-full h-screen p-2"
          placeholder="add note"
          id=""
        ></textarea>
      </div>
    </div>
  );
}
