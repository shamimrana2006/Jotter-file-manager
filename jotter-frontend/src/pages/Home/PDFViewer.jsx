import React, { useRef, useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaFilePdf, FaFolder, FaImage } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import pdfFile from "/Resume.pdf";
import { Document, Page } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
export default function PDFViewer() {
  const param = useParams();
  console.log(param);
  const location = useLocation();
  const navigate = useNavigate();
  const [openMenuId, setOpenMenuId] = useState(null);
  const [numPages, setNumPages] = useState();
  const [pageNumber, setPageNumber] = useState(1);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }
  const menuRef = useRef(null);

  const { fileURL, fileName, size, createdAt, _id, userEmail, favorite } =
    location.state;
  const toggleMenu = (id) => {
    setOpenMenuId(openMenuId === id ? null : id);
  };

  console.log(fileURL);

  const files = [
    { type: "pdf", name: "pdf.png", modifyAT: "Jan 18,2025", id: 1 },
    { type: "pdf", name: "project", modifyAT: "Jan 18,2025", id: 2 },
    { type: "pdf", name: "document.pdf", modifyAT: "Jan 18,2025", id: 3 },
    { type: "pdf", name: "project", modifyAT: "Jan 18,2025", id: 4 },
    { type: "pdf", name: "project", modifyAT: "Jan 18,2025", id: 5 },
    { type: "pdf", name: "project", modifyAT: "Jan 18,2025", id: 6 },
    { type: "pdf", name: "document.pdf", modifyAT: "Jan 18,2025", id: 7 },
    { type: "pdf", name: "document.pdf", modifyAT: "Jan 18,2025", id: 8 },
    { type: "pdf", name: "document.pdf", modifyAT: "Jan 18,2025", id: 9 },
    { type: "pdf", name: "project", modifyAT: "Jan 18,2025", id: 10 },
    { type: "pdf", name: "document.pdf", modifyAT: "Jan 18,2025", id: 11 },
    { type: "pdf", name: "project", modifyAT: "Jan 18,2025", id: 12 },
    { type: "pdf", name: "project", modifyAT: "Jan 18,2025", id: 13 },
  ];
  return (
    <div className="px-2 relative">
      <div className=" flex bg-white sticky top-0  z-50 justify-between py-3 pt-5  w-full ">
        <div className="flex gap-1 items-center">
          {" "}
          <IoIosArrowBack
            onClick={() => {
              navigate("/pdfs");
            }}
            className=" text-3xl"
          />
          <span className="text-2xl  ">{fileName}</span>
        </div>
        <div></div>
      </div>

      {/*  folders showing */}
      <div className="flex items-center w-full justify-center flex-col">
        <Document
          file={fileURL}
          scale={0.6}
          onLoadSuccess={onDocumentLoadSuccess}
        >
          <Page pageNumber={pageNumber} />
        </Document>
        <div className="flex gap-2">
          <button
            onClick={() => {
              pageNumber > 1 && setPageNumber(pageNumber - 1);
            }}
            className="rounded-md bg-gray-200 p-2"
          >
            Prev page
          </button>
          <button
            onClick={() => {
              Number(pageNumber) < numPages
                ? setPageNumber(pageNumber + 1)
                : "";
            }}
            className="rounded-md bg-gray-200 p-2"
          >
            next page
          </button>
        </div>
        <p>
          Page {pageNumber} of {numPages}
        </p>
      </div>
    </div>
  );
}








