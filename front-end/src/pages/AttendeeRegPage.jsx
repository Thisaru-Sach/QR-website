import React, { useState} from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import AttendeeRegForm from "../components/AttendeeRegForm.jsx";
import AttendeeListFile from "../components/AttendeelistFile.jsx";
import ToggleBtn from "../components/ToggleBtn.jsx";

function AttendeeRegPage() {

  const [singleRegLeft, setSingleRegLeft] = useState("0px");
  const [batchRegLeft, setBatchRegLeft] = useState("480px");

  function SingleRegSlideChange() {
    setSingleRegLeft("0px");
    setBatchRegLeft("480px");
  }
  function BatchRegSlideChange() {
    setSingleRegLeft("-480px");
    setBatchRegLeft("0px");
  }


  return (
    <>
      <div className="d-flex flex-column min-vh-100">
        <Navbar page="register"/>
        <div className="w-100 mt-4 d-flex justify-content-center align-content-center">
          <div className="d-flex flex-column justify-content-center align-self-center rounded-4 shadow-lg">
            {/*Toggle button */}
          <ToggleBtn SingleRegSlideChange={SingleRegSlideChange} BatchRegSlideChange={BatchRegSlideChange}/>
          {/*End fo toggle button code */}
          <div className=" view-board d-flex justify-content-center overflow-hidden">
            {/*Register form*/}
            <div
              className="view-slide login-cards px-1 d-flex justify-content-center"
              style={{ left: singleRegLeft }}
            >
              <AttendeeRegForm/>
            </div>
            {/*Sign up form*/}
            <div
              className="view-slide login-cards py-1 px-1 d-flex justify-content-center"
              style={{ left: batchRegLeft }}
            >
              <AttendeeListFile/>
            </div>
          </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default AttendeeRegPage;
