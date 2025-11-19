import { useEffect } from "react";
import brand_logo from '../assets/Logo.png';

function Navbar(props) {

  const type= props.page;

  function navigationMark() {
    if(type==="register"){
      document.getElementById("qrg").classList.add("active");
    }else if(type === "check"){
      document.getElementById("qrc").classList.add("active");
    }
  }

  useEffect(() => {
    navigationMark();
  }, []);

  return (
    <>
      <div>
        <nav className="main-color navbar navbar-expand-lg" data-bs-theme="dark">
          <div className="container-fluid">
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <a className="navbar-brand" href="#">
              <img className="brand-logo" src={brand_logo}/>
            </a>
            <div></div>
            <div className="main-color collapse navbar-collapse" data-bs-theme="dark" id="navbarNav">
              <ul className="navbar-nav justify-content-end flex-grow-1 pe-1">
                <li className="nav-item">
                  <a className="nav-link" id="qrg" aria-current="page" href="/reg">
                    QR-Generator
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" id="qrc" href="/check">
                    QR-Checker
                  </a>
                </li>
                <li className="nav-item">
                  <form action="/">
                    <button className="btn bg-white" data-bs-theme="light">Logout</button>
                  </form>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}

export default Navbar;
